import { bigint, boolean, index, integer, jsonb, pgTable, serial, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();

export const contentItemsTable = pgTable(
  "content_items",
  {
    id: serial("id").primaryKey(),
    type: text("type").notNull(),
    slug: text("slug").notNull(),
    locale: text("locale").notNull().default("fr"),
    title: text("title").notNull(),
    summary: text("summary").notNull().default(""),
    status: text("status").notNull().default("draft"),
    data: jsonb("data").$type<Record<string, unknown>>().notNull(),
    seoTitle: text("seo_title").notNull().default(""),
    seoDescription: text("seo_description").notNull().default(""),
    position: integer("position").notNull().default(0),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("content_type_slug_locale").on(t.type, t.slug, t.locale)],
);

/** Single-row style key/value storage: site settings and seed bookkeeping. */
export const appStateTable = pgTable("app_state", {
  key: text("key").primaryKey(),
  value: jsonb("value").$type<unknown>().notNull(),
  updatedAt: updatedAt(),
});

export const leadsTable = pgTable(
  "leads",
  {
    id: serial("id").primaryKey(),
    kind: text("kind").notNull().default("contact"),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    email: text("email").notNull(),
    company: text("company").notNull(),
    phone: text("phone").notNull().default(""),
    jobTitle: text("job_title").notNull().default(""),
    sector: text("sector").notNull().default(""),
    companySize: text("company_size").notNull().default(""),
    country: text("country").notNull().default(""),
    subject: text("subject").notNull().default(""),
    expertise: text("expertise").notNull().default(""),
    budget: text("budget").notNull().default(""),
    timeline: text("timeline").notNull().default(""),
    message: text("message").notNull().default(""),
    commercialConsent: boolean("commercial_consent").notNull().default(false),
    consentAt: timestamp("consent_at", { withTimezone: true }),
    status: text("status").notNull().default("nouveau"),
    owner: text("owner").notNull().default(""),
    sourcePage: text("source_page").notNull().default(""),
    utmSource: text("utm_source").notNull().default(""),
    utmMedium: text("utm_medium").notNull().default(""),
    utmCampaign: text("utm_campaign").notNull().default(""),
    utmTerm: text("utm_term").notNull().default(""),
    utmContent: text("utm_content").notNull().default(""),
    diagnosticId: uuid("diagnostic_id"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("leads_email_idx").on(t.email)],
);

export const leadNotesTable = pgTable("lead_notes", {
  id: serial("id").primaryKey(),
  leadId: integer("lead_id").notNull().references(() => leadsTable.id, { onDelete: "cascade" }),
  author: text("author").notNull(),
  body: text("body").notNull(),
  createdAt: createdAt(),
});

export const leadEventsTable = pgTable("lead_events", {
  id: serial("id").primaryKey(),
  leadId: integer("lead_id").notNull().references(() => leadsTable.id, { onDelete: "cascade" }),
  author: text("author").notNull(),
  description: text("description").notNull(),
  createdAt: createdAt(),
});

/** Anonymous: answers and score only, no personal data. */
export const diagnosticsTable = pgTable("diagnostics", {
  id: uuid("id").primaryKey().defaultRandom(),
  score: integer("score").notNull(),
  answers: jsonb("answers").$type<Record<string, number>>().notNull(),
  createdAt: createdAt(),
});

/**
 * Authentification de l'administration (better-auth). Aucun compte visiteur.
 * Les noms de propriétés suivent le modèle attendu par l'adaptateur Drizzle de better-auth.
 */
export const authUsersTable = pgTable("auth_users", {
  id: text("id").primaryKey(),
  name: text("name").notNull().default(""),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  /** super_admin | admin | editor */
  role: text("role").notNull().default("editor"),
  mustChangePassword: boolean("must_change_password").notNull().default(true),
  twoFactorEnabled: boolean("two_factor_enabled").default(false),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

const userId = () => text("user_id").notNull().references(() => authUsersTable.id, { onDelete: "cascade" });

export const authSessionsTable = pgTable(
  "auth_sessions",
  {
    id: text("id").primaryKey(),
    token: text("token").notNull().unique(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: userId(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("auth_sessions_user_idx").on(t.userId)],
);

export const authAccountsTable = pgTable(
  "auth_accounts",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: userId(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    /** Empreinte Argon2id. */
    password: text("password"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("auth_accounts_user_provider").on(t.userId, t.providerId)],
);

export const authVerificationsTable = pgTable(
  "auth_verifications",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("auth_verifications_identifier_idx").on(t.identifier)],
);

export const authTwoFactorsTable = pgTable(
  "auth_two_factors",
  {
    id: text("id").primaryKey(),
    /** Secret TOTP et codes de récupération, chiffrés par better-auth (BETTER_AUTH_SECRET). */
    secret: text("secret").notNull(),
    backupCodes: text("backup_codes").notNull(),
    userId: userId(),
    verified: boolean("verified").default(true),
    failedVerificationCount: integer("failed_verification_count").default(0),
    lockedUntil: timestamp("locked_until", { withTimezone: true }),
  },
  (t) => [index("auth_two_factors_user_idx").on(t.userId)],
);

export const authRateLimitsTable = pgTable("auth_rate_limits", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

export const auditLogTable = pgTable("audit_log", {
  id: serial("id").primaryKey(),
  actor: text("actor").notNull(),
  action: text("action").notNull(),
  target: text("target").notNull().default(""),
  createdAt: createdAt(),
});
