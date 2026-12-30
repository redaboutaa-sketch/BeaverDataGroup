import { boolean, index, integer, jsonb, pgTable, serial, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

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

export const adminUsersTable = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  role: text("role").notNull(),
  createdAt: createdAt(),
});

export const auditLogTable = pgTable("audit_log", {
  id: serial("id").primaryKey(),
  actor: text("actor").notNull(),
  action: text("action").notNull(),
  target: text("target").notNull().default(""),
  createdAt: createdAt(),
});
