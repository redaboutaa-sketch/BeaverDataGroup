import { and, eq } from "drizzle-orm";
import { appStateTable, auditLogTable, contentItemsTable, db } from "@workspace/db";
import { DEFAULT_SETTINGS, type SiteSettings } from "@workspace/content";
import { SEED_ITEMS } from "@workspace/content/seed";

export async function getSettings(): Promise<SiteSettings> {
  const [row] = await db.select().from(appStateTable).where(eq(appStateTable.key, "settings"));
  const saved = (row?.value ?? {}) as Partial<SiteSettings>;
  return { ...DEFAULT_SETTINGS, ...saved, legal: { ...DEFAULT_SETTINGS.legal, ...saved.legal } };
}

/** Destinataire des notifications internes. */
export const notificationRecipient = async () => process.env.ADMIN_EMAIL || process.env.CONTACT_EMAIL || (await getSettings()).contactEmail;

export async function saveState(key: string, value: unknown) {
  await db.insert(appStateTable).values({ key, value }).onConflictDoUpdate({ target: appStateTable.key, set: { value, updatedAt: new Date() } });
}

export const audit = (actor: string, action: string, target = "") => db.insert(auditLogTable).values({ actor, action, target });

/**
 * Inserts initial editorial content once per item. Items edited or deleted in the
 * back-office are never overwritten or recreated.
 */
export async function seedContent() {
  const [row] = await db.select().from(appStateTable).where(eq(appStateTable.key, "seeded"));
  const seeded = new Set((row?.value as string[] | undefined) ?? []);
  const positions: Record<string, number> = {};
  let added = 0;
  for (const item of SEED_ITEMS) {
    const position = (positions[item.type] = (positions[item.type] ?? 0) + 1);
    const key = `${item.type}:${item.slug}`;
    if (seeded.has(key)) continue;
    await db
      .insert(contentItemsTable)
      .values({ ...item, data: item.data as Record<string, unknown>, status: "published", position })
      .onConflictDoNothing();
    seeded.add(key);
    added++;
  }
  if (added) await saveState("seeded", [...seeded]);
  return added;
}

export const findContent = async (type: string, slug: string) =>
  (await db.select().from(contentItemsTable).where(and(eq(contentItemsTable.type, type), eq(contentItemsTable.slug, slug))))[0];
