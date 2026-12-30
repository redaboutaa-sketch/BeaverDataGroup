import { clerkClient, getAuth } from "@clerk/express";
import type { NextFunction, Request, Response } from "express";
import { eq } from "drizzle-orm";
import { adminUsersTable, db } from "@workspace/db";
import { fail } from "../lib/http";

export type Role = "admin" | "sales" | "editor";
export type AdminIdentity = { email: string; role: Role };

const emailCache = new Map<string, { email: string; until: number }>();

async function verifiedEmail(userId: string): Promise<string> {
  const hit = emailCache.get(userId);
  if (hit && hit.until > Date.now()) return hit.email;
  const user = await clerkClient.users.getUser(userId);
  const primary = user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId);
  const email = primary?.verification?.status === "verified" ? primary.emailAddress.toLowerCase() : "";
  emailCache.set(userId, { email, until: Date.now() + 60_000 });
  return email;
}

/**
 * The role is resolved server-side on every request: ADMIN_EMAIL is the owner,
 * other accounts must be listed in admin_users. Signing up grants nothing.
 */
export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const userId = getAuth(req).userId;
  if (!userId) return fail(res, 401, "Authentification requise");
  const email = await verifiedEmail(userId);
  if (!email) return fail(res, 403, "Adresse e-mail non vérifiée");
  let role: Role | undefined;
  if (email === process.env.ADMIN_EMAIL?.trim().toLowerCase()) role = "admin";
  else role = (await db.select().from(adminUsersTable).where(eq(adminUsersTable.email, email)))[0]?.role as Role | undefined;
  if (!role) return fail(res, 403, "Accès non autorisé");
  res.locals.admin = { email, role } satisfies AdminIdentity;
  next();
}

export const allow =
  (...roles: Role[]) =>
  (_req: Request, res: Response, next: NextFunction) =>
    roles.includes((res.locals.admin as AdminIdentity).role) ? next() : fail(res, 403, "Droits insuffisants");

/** CSRF defence for cookie-authenticated writes: the browser's origin must be ours. */
export function sameOrigin(req: Request, res: Response, next: NextFunction) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  const origin = req.get("origin");
  const host = (req.get("x-forwarded-host") ?? req.get("host") ?? "").split(",")[0]!.trim();
  if (req.get("sec-fetch-site") === "same-origin" || (origin && URL.canParse(origin) && new URL(origin).host === host)) return next();
  fail(res, 403, "Origine de la requête refusée");
}
