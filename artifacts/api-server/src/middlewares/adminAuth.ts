import type { NextFunction, Request, Response } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth";
import { PUBLIC_URL } from "../lib/env";
import { fail } from "../lib/http";
import { isRole, type Role } from "../lib/users";

export type AdminIdentity = { id: string; email: string; role: Role; mustChangePassword: boolean; twoFactorEnabled: boolean };

/** La session et le rôle sont relus en base à chaque requête : une révocation est immédiate. */
export async function currentAdmin(req: Request): Promise<AdminIdentity | null> {
  const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
  if (!session || !isRole(session.user.role)) return null;
  const { id, email, role, mustChangePassword, twoFactorEnabled } = session.user;
  return { id, email, role, mustChangePassword, twoFactorEnabled: Boolean(twoFactorEnabled) };
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const admin = await currentAdmin(req);
  if (!admin) return fail(res, 401, "Authentification requise");
  res.locals.admin = admin;
  next();
}

/** Tant que le mot de passe temporaire n'est pas remplacé, aucune donnée n'est accessible. */
export function requireOwnPassword(_req: Request, res: Response, next: NextFunction) {
  if ((res.locals.admin as AdminIdentity).mustChangePassword) return fail(res, 403, "Changement du mot de passe requis");
  next();
}

export const allow =
  (...roles: Role[]) =>
  (_req: Request, res: Response, next: NextFunction) =>
    roles.includes((res.locals.admin as AdminIdentity).role) ? next() : fail(res, 403, "Droits insuffisants");

/** Protection CSRF (en plus de SameSite=Strict) : l'écriture doit provenir de notre propre origine. */
export function sameOrigin(req: Request, res: Response, next: NextFunction) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  if (req.get("origin") === PUBLIC_URL) return next();
  fail(res, 403, "Origine de la requête refusée");
}
