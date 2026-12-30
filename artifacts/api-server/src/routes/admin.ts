import { Router, type IRouter } from "express";
import { and, asc, desc, eq, ilike, lt, ne, or, type SQL } from "drizzle-orm";
import { adminUsersTable, auditLogTable, contentItemsTable, db, diagnosticsTable, leadEventsTable, leadNotesTable, leadsTable } from "@workspace/db";
import {
  AddAdminUserBody, AddLeadNoteBody, AddLeadNoteParams, CreateContentBody, DeleteContentParams, DeleteLeadParams,
  GetAdminContentParams, GetLeadParams, ListAdminContentQueryParams, ListLeadsQueryParams, RemoveAdminUserParams,
  UpdateContentBody, UpdateContentParams, UpdateLeadBody, UpdateLeadParams, UpdateSettingsBody,
} from "@workspace/api-zod";
import { CONTENT_TYPES } from "@workspace/content";
import { allow, requireAdmin, sameOrigin, type AdminIdentity } from "../middlewares/adminAuth";
import { toCsv } from "../lib/csv";
import { fail, parse } from "../lib/http";
import { smtpConfig, verifySmtp } from "../lib/mail";
import { validateContent, validateSettings } from "../lib/validate";
import { audit, findContent, getSettings, saveState } from "../lib/store";

const router: IRouter = Router();
router.use(sameOrigin, requireAdmin);
router.use((_req, res, next) => { res.set("Cache-Control", "no-store"); next(); });

const me = (res: { locals: Record<string, unknown> }) => res.locals.admin as AdminIdentity;
const STATUSES = ["nouveau", "a_qualifier", "qualifie", "rdv_planifie", "proposition_envoyee", "gagne", "perdu", "archive"];
const sales = allow("admin", "sales");
const editor = allow("admin", "editor");
const owner = allow("admin");

/** Retention is applied lazily, when the prospect data is consulted. Won deals are kept. */
async function purgeExpired() {
  const { retentionMonths } = await getSettings();
  if (!retentionMonths) return;
  const limit = new Date();
  limit.setMonth(limit.getMonth() - retentionMonths);
  const removed = await db.delete(leadsTable).where(and(lt(leadsTable.updatedAt, limit), ne(leadsTable.status, "gagne"))).returning({ id: leadsTable.id });
  if (removed.length) await audit("système", "purge_conservation", `${removed.length} prospect(s)`);
}

function leadFilters(q: { search?: string; status?: string; source?: string; sector?: string; expertise?: string }) {
  const where: (SQL | undefined)[] = [];
  if (q.search) {
    const like = `%${q.search.replace(/[\\%_]/g, "\\$&")}%`;
    where.push(or(ilike(leadsTable.firstName, like), ilike(leadsTable.lastName, like), ilike(leadsTable.email, like), ilike(leadsTable.company, like)));
  }
  if (q.status) where.push(eq(leadsTable.status, q.status));
  if (q.source) where.push(eq(leadsTable.utmSource, q.source));
  if (q.sector) where.push(eq(leadsTable.sector, q.sector));
  if (q.expertise) where.push(eq(leadsTable.expertise, q.expertise));
  return and(...where);
}

router.get("/me", (_req, res) => { res.json(me(res)); });

router.get("/stats", async (_req, res) => {
  await purgeExpired();
  const isEditor = me(res).role === "editor";
  const leads = await db.select().from(leadsTable);
  const diagnostics = await db.select({ id: diagnosticsTable.id }).from(diagnosticsTable);
  const group = (key: (l: (typeof leads)[number]) => string) => {
    const counts = new Map<string, number>();
    for (const l of leads) counts.set(key(l), (counts.get(key(l)) ?? 0) + 1);
    return [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
  };
  const fromDiagnostic = leads.filter((l) => l.kind === "diagnostic").length;
  res.json({
    totalLeads: leads.length,
    totalDiagnostics: diagnostics.length,
    newLeads: leads.filter((l) => l.status === "nouveau").length,
    byExpertise: group((l) => l.expertise || "Non précisée"),
    bySector: group((l) => l.sector || "Non précisé"),
    // Campaign names are prospect-level data; editors only see totals.
    bySource: isEditor ? [] : group((l) => l.utmSource || "Direct ou inconnu"),
    byStatus: group((l) => l.status),
    overTime: group((l) => l.createdAt.toISOString().slice(0, 7)).sort((a, b) => a.label.localeCompare(b.label)),
    wonRate: leads.length ? Math.round((leads.filter((l) => l.status === "gagne").length / leads.length) * 100) : null,
    diagnosticConversionRate: diagnostics.length ? Math.min(100, Math.round((fromDiagnostic / diagnostics.length) * 100)) : null,
  });
});

router.get("/leads.csv", sales, async (req, res) => {
  const q = parse(res, ListLeadsQueryParams, req.query);
  if (!q) return;
  const rows = await db.select().from(leadsTable).where(leadFilters(q)).orderBy(desc(leadsTable.createdAt));
  const columns = ["id", "createdAt", "kind", "status", "owner", "firstName", "lastName", "email", "phone", "company", "jobTitle", "sector", "companySize", "country", "subject", "expertise", "budget", "timeline", "message", "commercialConsent", "sourcePage", "utmSource", "utmMedium", "utmCampaign"] as const;
  await audit(me(res).email, "export_csv", `${rows.length} prospect(s)`);
  res.type("text/csv; charset=utf-8").set("Content-Disposition", 'attachment; filename="prospects-bdg.csv"').send(toCsv([...columns], rows.map((r) => columns.map((c) => r[c]))));
});

const withScore = async (lead: typeof leadsTable.$inferSelect) => {
  const [d] = lead.diagnosticId ? await db.select().from(diagnosticsTable).where(eq(diagnosticsTable.id, lead.diagnosticId)) : [];
  return { ...lead, ...(d ? { diagnosticScore: d.score } : {}) };
};

router.get("/leads", sales, async (req, res) => {
  const q = parse(res, ListLeadsQueryParams, req.query);
  if (!q) return;
  await purgeExpired();
  res.json(await db.select().from(leadsTable).where(leadFilters(q)).orderBy(desc(leadsTable.createdAt)));
});

router.get("/leads/:id", sales, async (req, res) => {
  const p = parse(res, GetLeadParams, req.params);
  if (!p) return;
  const [lead] = await db.select().from(leadsTable).where(eq(leadsTable.id, p.id));
  if (!lead) return fail(res, 404, "Prospect introuvable");
  const notes = await db.select().from(leadNotesTable).where(eq(leadNotesTable.leadId, p.id)).orderBy(desc(leadNotesTable.id));
  const history = await db.select().from(leadEventsTable).where(eq(leadEventsTable.leadId, p.id)).orderBy(desc(leadEventsTable.id));
  res.json({ lead: await withScore(lead), notes, history });
});

router.patch("/leads/:id", sales, async (req, res) => {
  const p = parse(res, UpdateLeadParams, req.params);
  const body = p && parse(res, UpdateLeadBody, req.body);
  if (!p || !body) return;
  if (body.status && !STATUSES.includes(body.status)) return fail(res, 400, "Statut inconnu");
  const [lead] = await db.update(leadsTable).set({ ...body, updatedAt: new Date() }).where(eq(leadsTable.id, p.id)).returning();
  if (!lead) return fail(res, 404, "Prospect introuvable");
  const changes = [body.status && `Statut : ${body.status}`, body.owner !== undefined && `Responsable : ${body.owner || "aucun"}`].filter(Boolean).join(", ");
  if (changes) await db.insert(leadEventsTable).values({ leadId: p.id, author: me(res).email, description: changes });
  await audit(me(res).email, "modification_prospect", `#${p.id}`);
  res.json(await withScore(lead));
});

router.delete("/leads/:id", owner, async (req, res) => {
  const p = parse(res, DeleteLeadParams, req.params);
  if (!p) return;
  const [lead] = await db.delete(leadsTable).where(eq(leadsTable.id, p.id)).returning();
  if (!lead) return fail(res, 404, "Prospect introuvable");
  await audit(me(res).email, "suppression_prospect", `#${p.id}`);
  res.status(204).end();
});

router.post("/leads/:id/notes", sales, async (req, res) => {
  const p = parse(res, AddLeadNoteParams, req.params);
  const body = p && parse(res, AddLeadNoteBody, req.body);
  if (!p || !body) return;
  if (!body.body.trim()) return fail(res, 400, "Note vide");
  const [lead] = await db.select({ id: leadsTable.id }).from(leadsTable).where(eq(leadsTable.id, p.id));
  if (!lead) return fail(res, 404, "Prospect introuvable");
  const [note] = await db.insert(leadNotesTable).values({ leadId: p.id, author: me(res).email, body: body.body.trim() }).returning();
  res.status(201).json(note);
});

router.get("/content", editor, async (req, res) => {
  const q = parse(res, ListAdminContentQueryParams, req.query);
  if (!q) return;
  res.json(await db.select().from(contentItemsTable).where(q.type ? eq(contentItemsTable.type, q.type) : undefined).orderBy(asc(contentItemsTable.type), asc(contentItemsTable.position), asc(contentItemsTable.id)));
});

router.get("/content/:id", editor, async (req, res) => {
  const p = parse(res, GetAdminContentParams, req.params);
  if (!p) return;
  const [item] = await db.select().from(contentItemsTable).where(eq(contentItemsTable.id, p.id));
  if (!item) return fail(res, 404, "Contenu introuvable");
  res.json(item);
});

router.post("/content", editor, async (req, res) => {
  const body = parse(res, CreateContentBody, req.body);
  if (!body) return;
  const problem = validateContent(body, CONTENT_TYPES);
  if (problem) return fail(res, 400, problem);
  if (await findContent(body.type, body.slug)) return fail(res, 409, "Cette adresse (slug) existe déjà pour ce type");
  const [item] = await db.insert(contentItemsTable).values(body).returning();
  await audit(me(res).email, "creation_contenu", `${body.type}/${body.slug}`);
  res.status(201).json(item);
});

router.put("/content/:id", editor, async (req, res) => {
  const p = parse(res, UpdateContentParams, req.params);
  const body = p && parse(res, UpdateContentBody, req.body);
  if (!p || !body) return;
  const problem = validateContent(body, CONTENT_TYPES);
  if (problem) return fail(res, 400, problem);
  const clash = await findContent(body.type, body.slug);
  if (clash && clash.id !== p.id) return fail(res, 409, "Cette adresse (slug) existe déjà pour ce type");
  const [item] = await db.update(contentItemsTable).set({ ...body, updatedAt: new Date() }).where(eq(contentItemsTable.id, p.id)).returning();
  if (!item) return fail(res, 404, "Contenu introuvable");
  await audit(me(res).email, "modification_contenu", `${item.type}/${item.slug} (${item.status})`);
  res.json(item);
});

router.delete("/content/:id", editor, async (req, res) => {
  const p = parse(res, DeleteContentParams, req.params);
  if (!p) return;
  const [item] = await db.delete(contentItemsTable).where(eq(contentItemsTable.id, p.id)).returning();
  if (!item) return fail(res, 404, "Contenu introuvable");
  await audit(me(res).email, "suppression_contenu", `${item.type}/${item.slug}`);
  res.status(204).end();
});

const settingsPayload = async () => {
  const settings = await getSettings();
  return {
    settings,
    smtpConfigured: Boolean(smtpConfig()),
    emailFrom: smtpConfig()?.from ?? "",
    notificationRecipient: process.env.ADMIN_EMAIL || process.env.CONTACT_EMAIL || settings.contactEmail,
  };
};

router.get("/settings", owner, async (_req, res) => { res.json(await settingsPayload()); });

router.put("/settings", owner, async (req, res) => {
  const body = parse(res, UpdateSettingsBody, req.body);
  if (!body) return;
  const problem = validateSettings(body);
  if (problem) return fail(res, 400, problem);
  await saveState("settings", body);
  await audit(me(res).email, "modification_parametres");
  res.json(await settingsPayload());
});

router.post("/smtp-test", owner, async (_req, res) => {
  await audit(me(res).email, "test_smtp");
  res.json(await verifySmtp());
});

router.get("/users", owner, async (_req, res) => { res.json(await db.select().from(adminUsersTable).orderBy(asc(adminUsersTable.email))); });

router.post("/users", owner, async (req, res) => {
  const body = parse(res, AddAdminUserBody, req.body);
  if (!body) return;
  const email = body.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !["admin", "sales", "editor"].includes(body.role)) return fail(res, 400, "Adresse ou rôle invalide");
  const [user] = await db.insert(adminUsersTable).values({ email, role: body.role }).onConflictDoUpdate({ target: adminUsersTable.email, set: { role: body.role } }).returning();
  await audit(me(res).email, "attribution_role", `${email} (${body.role})`);
  res.status(201).json(user);
});

router.delete("/users/:id", owner, async (req, res) => {
  const p = parse(res, RemoveAdminUserParams, req.params);
  if (!p) return;
  const [user] = await db.delete(adminUsersTable).where(eq(adminUsersTable.id, p.id)).returning();
  if (!user) return fail(res, 404, "Utilisateur introuvable");
  await audit(me(res).email, "retrait_role", user.email);
  res.status(204).end();
});

router.get("/audit", owner, async (_req, res) => { res.json(await db.select().from(auditLogTable).orderBy(desc(auditLogTable.id)).limit(300)); });

export default router;
