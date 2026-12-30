import { buffer } from "node:stream/consumers";
import { Router, type IRouter } from "express";
import rateLimit from "express-rate-limit";
import { and, asc, eq, gt } from "drizzle-orm";
import { contentItemsTable, db, diagnosticsTable, leadEventsTable, leadsTable } from "@workspace/db";
import {
  CreateLeadBody, GetContentParams, ListContentQueryParams, RequestDiagnosticReportBody, ScoreDiagnosticBody,
} from "@workspace/api-zod";
import { publicQuestions, score } from "../lib/diagnostic";
import { fail, parse } from "../lib/http";
import { MAIL_STATUS_LABEL, sendMail } from "../lib/mail";
import { diagnosticEmail, leadReceiptEmail, newDiagnosticLeadEmail, newLeadEmail } from "../lib/mail-templates";
import { diagnosticPdf } from "../lib/report";
import { findContent, getSettings, notificationRecipient } from "../lib/store";

const router: IRouter = Router();
const limiter = (limit: number) =>
  rateLimit({ windowMs: 10 * 60_000, limit, standardHeaders: "draft-7", legacyHeaders: false, message: { error: "Trop de demandes. Réessayez dans quelques minutes." } });

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const META_KEYS = ["number", "shortTitle", "image", "sectors", "functions", "technologies", "solutionType", "category", "publishedAt", "readingMinutes", "vendor", "group", "relationship", "solutions", "heroLede"];

router.get("/content", async (req, res) => {
  const query = parse(res, ListContentQueryParams, req.query);
  if (!query) return;
  const where = [eq(contentItemsTable.status, "published")];
  if (query.type) where.push(eq(contentItemsTable.type, query.type));
  const rows = await db.select().from(contentItemsTable).where(and(...where)).orderBy(asc(contentItemsTable.type), asc(contentItemsTable.position), asc(contentItemsTable.id));
  res.json(
    rows.map((r) => ({
      id: r.id, type: r.type, slug: r.slug, title: r.title, summary: r.summary, position: r.position, updatedAt: r.updatedAt,
      meta: Object.fromEntries(META_KEYS.filter((k) => r.data[k] !== undefined).map((k) => [k, r.data[k]])),
    })),
  );
});

router.get("/content/:type/:slug", async (req, res) => {
  const params = parse(res, GetContentParams, req.params);
  if (!params) return;
  const item = await findContent(params.type, params.slug);
  if (!item || item.status !== "published") return fail(res, 404, "Contenu introuvable");
  res.json(item);
});

router.get("/site", async (_req, res) => {
  res.json(await getSettings());
});

router.get("/diagnostic/questions", (_req, res) => {
  res.json(publicQuestions());
});

router.post("/diagnostic/score", limiter(30), async (req, res) => {
  const body = parse(res, ScoreDiagnosticBody, req.body);
  if (!body) return;
  const answers = Object.fromEntries(body.answers.map((a) => [a.questionId, a.value]));
  const id = crypto.randomUUID();
  let result;
  try {
    result = score(id, answers);
  } catch (err) {
    if (err instanceof RangeError) return fail(res, 400, err.message);
    throw err;
  }
  await db.insert(diagnosticsTable).values({ id, score: result.score, answers });
  res.json(result);
});

router.get("/diagnostic/report.pdf", limiter(30), async (req, res) => {
  const id = String(req.query.id ?? "");
  const [row] = UUID.test(id) ? await db.select().from(diagnosticsTable).where(eq(diagnosticsTable.id, id)) : [];
  if (!row) return fail(res, 404, "Rapport introuvable");
  res.type("application/pdf").set("Content-Disposition", 'attachment; filename="diagnostic-data-ia-bdg.pdf"').set("Cache-Control", "private, no-store");
  diagnosticPdf(score(row.id, row.answers), row.createdAt).pipe(res);
});

router.post("/diagnostic/report", limiter(5), async (req, res) => {
  const body = parse(res, RequestDiagnosticReportBody, req.body);
  if (!body) return;
  if (!EMAIL.test(body.email)) return fail(res, 400, "Adresse e-mail invalide");
  if (body.website) return void res.status(201).json({ reportUrl: "/api/diagnostic/report.pdf", emailSent: false });
  const [diagnostic] = UUID.test(body.diagnosticId) ? await db.select().from(diagnosticsTable).where(eq(diagnosticsTable.id, body.diagnosticId)) : [];
  if (!diagnostic) return fail(res, 404, "Diagnostic introuvable");
  if (![body.firstName, body.lastName, body.company].every((v) => v.trim())) return fail(res, 400, "Champs obligatoires manquants");
  const email = body.email.trim().toLowerCase();
  const reportUrl = `/api/diagnostic/report.pdf?id=${diagnostic.id}`;
  const [existing] = await db.select({ id: leadsTable.id }).from(leadsTable).where(and(eq(leadsTable.email, email), eq(leadsTable.diagnosticId, diagnostic.id)));
  let emailSent = false;
  if (!existing) {
    const [lead] = await db
      .insert(leadsTable)
      .values({
        kind: "diagnostic", firstName: body.firstName.trim(), lastName: body.lastName.trim(), email, company: body.company.trim(),
        jobTitle: body.jobTitle ?? "", subject: `Rapport de diagnostic (${diagnostic.score}/100)`, commercialConsent: body.commercialConsent,
        consentAt: body.commercialConsent ? new Date() : null, sourcePage: "/diagnostic-data-ia", diagnosticId: diagnostic.id,
      })
      .returning();
    await db.insert(leadEventsTable).values({ leadId: lead!.id, author: "Site web", description: "Rapport de diagnostic demandé" });
    const result = score(diagnostic.id, diagnostic.answers);
    const pdf = await buffer(diagnosticPdf(result, diagnostic.createdAt));
    const [report, notification] = await Promise.all([
      sendMail(email, diagnosticEmail(result.score, result.level, reportUrl), { attachments: [{ filename: "diagnostic-data-ia-bdg.pdf", content: pdf, contentType: "application/pdf" }] }),
      sendMail(await notificationRecipient(), newDiagnosticLeadEmail({ id: lead!.id, company: lead!.company, score: result.score })),
    ]);
    emailSent = report === "sent";
    await db.insert(leadEventsTable).values({ leadId: lead!.id, author: "Site web", description: `Rapport par e-mail : ${MAIL_STATUS_LABEL[report]} ; notification interne : ${MAIL_STATUS_LABEL[notification]}` });
  }
  res.status(201).json({ reportUrl, emailSent });
});

router.post("/leads", limiter(5), async (req, res) => {
  const body = parse(res, CreateLeadBody, req.body);
  if (!body) return;
  // Bots: filled honeypot or instant submission. Pretend success, store nothing.
  if (body.website || (body.formStartedAt && Date.now() - body.formStartedAt < 3000)) {
    return void res.status(201).json({ ok: true, duplicate: false, emailSent: false });
  }
  const text = (v?: string) => v?.trim() ?? "";
  const email = text(body.email).toLowerCase();
  if (!EMAIL.test(email)) return fail(res, 400, "Adresse e-mail invalide");
  if (![body.firstName, body.lastName, body.company, body.message].every((v) => v.trim())) return fail(res, 400, "Champs obligatoires manquants");
  if (!body.privacyAcknowledged) return fail(res, 400, "Veuillez prendre connaissance de l'information sur vos données");

  const since = new Date(Date.now() - 24 * 3600_000);
  const [duplicate] = await db.select({ id: leadsTable.id }).from(leadsTable).where(and(eq(leadsTable.email, email), eq(leadsTable.message, text(body.message)), gt(leadsTable.createdAt, since)));
  if (duplicate) return void res.status(201).json({ ok: true, duplicate: true, emailSent: false });

  const [lead] = await db
    .insert(leadsTable)
    .values({
      firstName: text(body.firstName), lastName: text(body.lastName), email, company: text(body.company), message: text(body.message),
      phone: text(body.phone), jobTitle: text(body.jobTitle), sector: text(body.sector), companySize: text(body.companySize),
      country: text(body.country), subject: text(body.subject), expertise: text(body.expertise), budget: text(body.budget),
      timeline: text(body.timeline), commercialConsent: body.commercialConsent, consentAt: body.commercialConsent ? new Date() : null,
      sourcePage: text(body.sourcePage), utmSource: text(body.utmSource), utmMedium: text(body.utmMedium),
      utmCampaign: text(body.utmCampaign), utmTerm: text(body.utmTerm), utmContent: text(body.utmContent),
    })
    .returning();
  await db.insert(leadEventsTable).values({ leadId: lead!.id, author: "Site web", description: "Demande reçue via le formulaire de contact" });

  const recipient = await notificationRecipient();
  const [receipt, notification] = await Promise.all([
    sendMail(email, leadReceiptEmail(), { replyTo: process.env.CONTACT_EMAIL || recipient || undefined }),
    sendMail(recipient, newLeadEmail(lead!), { replyTo: email }),
  ]);
  const emailSent = receipt === "sent";
  await db.insert(leadEventsTable).values({ leadId: lead!.id, author: "Site web", description: `Accusé de réception : ${MAIL_STATUS_LABEL[receipt]} ; notification interne : ${MAIL_STATUS_LABEL[notification]}` });
  res.status(201).json({ ok: true, duplicate: false, emailSent });
});

export default router;
