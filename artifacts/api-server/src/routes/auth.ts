import { Router, type IRouter, type Request } from "express";
import { eq } from "drizzle-orm";
import { fromNodeHeaders } from "better-auth/node";
import { authUsersTable, db } from "@workspace/db";
import { CLIENT_IP_HEADER, auth } from "../lib/auth";
import { PUBLIC_URL } from "../lib/env";
import { fail } from "../lib/http";
import { sendMail } from "../lib/mail";
import { passwordChangedEmail } from "../lib/mail-templates";
import { audit } from "../lib/store";
import { currentAdmin, sameOrigin } from "../middlewares/adminAuth";

/**
 * Passerelle vers better-auth. Liste blanche : toute autre route de la bibliothèque (inscription,
 * modification de profil, connexion sociale…) répond 404, et seuls les champs listés sont transmis.
 */
type Rule = { fields: string[]; audit?: string; failure?: string };
const ROUTES: Record<string, Rule> = {
  "/sign-in/email": { fields: ["email", "password"], audit: "connexion", failure: "connexion_refusee" },
  "/sign-out": { fields: [], audit: "deconnexion" },
  "/request-password-reset": { fields: ["email"], audit: "demande_reinitialisation" },
  "/reset-password": { fields: ["token", "newPassword"], audit: "mot_de_passe_reinitialise" },
  "/change-password": { fields: ["currentPassword", "newPassword"], audit: "mot_de_passe_modifie", failure: "changement_mot_de_passe_refuse" },
  "/revoke-other-sessions": { fields: [], audit: "revocation_sessions" },
  "/two-factor/enable": { fields: ["password"], audit: "2fa_initialisee" },
  "/two-factor/disable": { fields: ["password"], audit: "2fa_desactivee", failure: "2fa_desactivation_refusee" },
  "/two-factor/verify-totp": { fields: ["code"], audit: "2fa_verifiee", failure: "2fa_refusee" },
  "/two-factor/verify-backup-code": { fields: ["code"], audit: "2fa_code_recuperation_utilise", failure: "2fa_refusee" },
  "/two-factor/generate-backup-codes": { fields: ["password"], audit: "2fa_codes_regeneres" },
};

const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "Adresse ou mot de passe incorrect",
  INVALID_PASSWORD: "Mot de passe incorrect",
  INVALID_TOKEN: "Lien expiré ou déjà utilisé. Demandez-en un nouveau.",
  INVALID_CODE: "Code incorrect",
  INVALID_BACKUP_CODE: "Code de récupération incorrect",
  INVALID_TWO_FACTOR_COOKIE: "La vérification a expiré. Reconnectez-vous.",
  PASSWORD_TOO_SHORT: "Le mot de passe doit compter au moins 12 caractères",
  PASSWORD_TOO_LONG: "Mot de passe trop long",
  TOTP_ALREADY_ENABLED: "La double authentification est déjà active",
};

function forward(req: Request, path: string, body: object) {
  const headers = fromNodeHeaders(req.headers);
  for (const h of ["content-length", "transfer-encoding", "connection", "content-encoding"]) headers.delete(h);
  headers.set("content-type", "application/json");
  headers.set(CLIENT_IP_HEADER, req.ip ?? "");
  return auth.handler(new Request(`${PUBLIC_URL}/api/auth${path}`, { method: "POST", headers, body: JSON.stringify(body) }));
}

const router: IRouter = Router();
router.use((_req, res, next) => { res.set("Cache-Control", "no-store"); next(); });

router.post("/{*path}", sameOrigin, async (req, res) => {
  const rule = Object.hasOwn(ROUTES, req.path) ? ROUTES[req.path] : undefined;
  if (!rule) return fail(res, 404, "Ressource introuvable");
  const input = (req.body ?? {}) as Record<string, unknown>;
  if (rule.fields.some((f) => typeof input[f] !== "string" || !input[f] || (input[f] as string).length > 512)) return fail(res, 400, "Champs obligatoires manquants");
  const body: Record<string, unknown> = Object.fromEntries(rule.fields.map((f) => [f, input[f]]));
  if (typeof body.email === "string") body.email = body.email.trim().toLowerCase();
  if (req.path === "/change-password") {
    if (body.currentPassword === body.newPassword) return fail(res, 400, "Le nouveau mot de passe doit être différent de l'ancien");
    body.revokeOtherSessions = true;
  }

  const before = await currentAdmin(req);
  const response = await forward(req, req.path, body);
  const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  const user = data?.user as { email?: string } | undefined;
  const actor = before?.email ?? user?.email ?? (body.email as string | undefined) ?? "anonyme";

  for (const cookie of response.headers.getSetCookie()) res.append("Set-Cookie", cookie);

  if (!response.ok) {
    if (response.status === 429) {
      const retry = response.headers.get("x-retry-after");
      if (retry) res.set("Retry-After", retry);
      return fail(res, 429, "Trop de tentatives. Réessayez dans quelques minutes.");
    }
    if (rule.failure) await audit(actor, rule.failure);
    if (response.status >= 500) req.log.error({ path: req.path }, "auth failure");
    return fail(res, response.status, MESSAGES[String(data?.code)] ?? "Demande refusée");
  }

  const twoFactorRequired = Boolean(data?.twoFactorRedirect);
  if (req.path === "/change-password" && before) {
    await db.update(authUsersTable).set({ mustChangePassword: false }).where(eq(authUsersTable.id, before.id));
    void sendMail(before.email, passwordChangedEmail());
  }
  if (rule.audit) await audit(actor, twoFactorRequired ? "connexion_en_attente_2fa" : rule.audit);
  // Le jeton de session reste dans le cookie HttpOnly : il n'est jamais renvoyé dans le corps.
  res.json({
    ok: true,
    ...(twoFactorRequired ? { twoFactorRequired } : {}),
    ...(data?.totpURI ? { totpURI: data.totpURI } : {}),
    ...(data?.backupCodes ? { backupCodes: data.backupCodes } : {}),
  });
});

export default router;
