import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { twoFactor } from "better-auth/plugins";
import { eq } from "drizzle-orm";
import {
  authAccountsTable, authRateLimitsTable, authSessionsTable, authTwoFactorsTable, authUsersTable, authVerificationsTable, db,
} from "@workspace/db";
import { PUBLIC_URL } from "./env";
import { sendMail } from "./mail";
import { passwordResetEmail } from "./mail-templates";
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH, hashPassword, verifyPassword } from "./password";

const secret = process.env.BETTER_AUTH_SECRET;
if (!secret || secret.length < 32) throw new Error("BETTER_AUTH_SECRET doit être défini (32 caractères au minimum).");

const secure = PUBLIC_URL.startsWith("https://");

/** En-tête interne écrit par routes/auth.ts à partir de req.ip ; toute valeur reçue du client est écrasée. */
export const CLIENT_IP_HEADER = "x-bdg-client-ip";

export const auth = betterAuth({
  appName: "Beaver Data Group",
  baseURL: PUBLIC_URL,
  basePath: "/api/auth",
  secret,
  trustedOrigins: [PUBLIC_URL],
  telemetry: { enabled: false },
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: authUsersTable, session: authSessionsTable, account: authAccountsTable,
      verification: authVerificationsTable, twoFactor: authTwoFactorsTable, rateLimit: authRateLimitsTable,
    },
  }),
  user: {
    additionalFields: {
      role: { type: "string", required: true, input: false },
      mustChangePassword: { type: "boolean", required: true, input: false },
    },
  },
  emailAndPassword: {
    enabled: true,
    disableSignUp: true, // aucun compte ne se crée publiquement
    minPasswordLength: MIN_PASSWORD_LENGTH,
    maxPasswordLength: MAX_PASSWORD_LENGTH,
    password: { hash: hashPassword, verify: ({ hash, password }) => verifyPassword(hash, password) },
    resetPasswordTokenExpiresIn: 3600,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, token }) => {
      // Jeton dans le fragment : il n'atteint ni les journaux du serveur ni l'en-tête Referer.
      await sendMail(user.email, passwordResetEmail(`${PUBLIC_URL}/reinitialisation#jeton=${encodeURIComponent(token)}`));
    },
    onPasswordReset: async ({ user }) => {
      await db.update(authUsersTable).set({ mustChangePassword: false }).where(eq(authUsersTable.id, user.id));
    },
  },
  session: { expiresIn: 12 * 3600, updateAge: 3600, cookieCache: { enabled: false } },
  rateLimit: {
    enabled: true,
    storage: "database",
    window: 60,
    max: 60,
    customRules: {
      "/sign-in/email": { window: 900, max: 10 },
      "/request-password-reset": { window: 3600, max: 5 },
      "/reset-password": { window: 900, max: 10 },
      "/change-password": { window: 900, max: 10 },
      "/two-factor/*": { window: 300, max: 10 },
    },
  },
  advanced: {
    cookiePrefix: "bdg",
    useSecureCookies: secure,
    defaultCookieAttributes: { httpOnly: true, secure, sameSite: "strict", path: "/" },
    ipAddress: { ipAddressHeaders: [CLIENT_IP_HEADER] },
  },
  plugins: [twoFactor({ issuer: "Beaver Data Group" })],
});
