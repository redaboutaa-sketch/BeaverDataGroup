import { and, asc, eq } from "drizzle-orm";
import { authAccountsTable, authSessionsTable, authTwoFactorsTable, authUsersTable, db } from "@workspace/db";
import { hashPassword } from "./password";

export const ROLES = ["super_admin", "admin", "editor"] as const;
export type Role = (typeof ROLES)[number];
export const isRole = (v: string): v is Role => (ROLES as readonly string[]).includes(v);
export const normalizeEmail = (v: string) => v.trim().toLowerCase();

const publicColumns = {
  id: authUsersTable.id, email: authUsersTable.email, role: authUsersTable.role, createdAt: authUsersTable.createdAt,
  twoFactorEnabled: authUsersTable.twoFactorEnabled, mustChangePassword: authUsersTable.mustChangePassword,
};

export const listUsers = async () =>
  (await db.select(publicColumns).from(authUsersTable).orderBy(asc(authUsersTable.email))).map((u) => ({ ...u, twoFactorEnabled: Boolean(u.twoFactorEnabled) }));

export const findUser = async (email: string) => (await db.select().from(authUsersTable).where(eq(authUsersTable.email, normalizeEmail(email))))[0];

/** Le mot de passe fourni est temporaire : son changement est exigé à la première connexion. */
export async function createUser(email: string, role: Role, password: string) {
  const id = crypto.randomUUID();
  const encoded = await hashPassword(password);
  await db.transaction(async (tx) => {
    await tx.insert(authUsersTable).values({ id, email: normalizeEmail(email), role, emailVerified: true, mustChangePassword: true });
    await tx.insert(authAccountsTable).values({ id: crypto.randomUUID(), accountId: id, providerId: "credential", userId: id, password: encoded });
  });
  return id;
}

/** Remplace le mot de passe, exige son changement et révoque toutes les sessions. */
export async function resetPassword(userId: string, password: string) {
  const encoded = await hashPassword(password);
  await db.transaction(async (tx) => {
    await tx.update(authAccountsTable).set({ password: encoded, updatedAt: new Date() }).where(and(eq(authAccountsTable.userId, userId), eq(authAccountsTable.providerId, "credential")));
    await tx.update(authUsersTable).set({ mustChangePassword: true, updatedAt: new Date() }).where(eq(authUsersTable.id, userId));
    await tx.delete(authSessionsTable).where(eq(authSessionsTable.userId, userId));
  });
}

export async function disableTwoFactor(userId: string) {
  await db.transaction(async (tx) => {
    await tx.delete(authTwoFactorsTable).where(eq(authTwoFactorsTable.userId, userId));
    await tx.update(authUsersTable).set({ twoFactorEnabled: false, updatedAt: new Date() }).where(eq(authUsersTable.id, userId));
    await tx.delete(authSessionsTable).where(eq(authSessionsTable.userId, userId));
  });
}
