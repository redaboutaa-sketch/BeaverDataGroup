import { and, lt, ne } from "drizzle-orm";
import { db, diagnosticsTable, leadsTable } from "@workspace/db";
import { audit, getSettings } from "./store";

/**
 * Durée de conservation annoncée aux visiteurs : les prospects sans suite et les diagnostics plus anciens sont
 * supprimés. Les affaires gagnées sont conservées. Une durée de 0 désactive la purge.
 */
export async function purgeExpired() {
  const { retentionMonths } = await getSettings();
  if (!retentionMonths) return;
  const limit = new Date();
  limit.setMonth(limit.getMonth() - retentionMonths);
  const leads = await db.delete(leadsTable).where(and(lt(leadsTable.updatedAt, limit), ne(leadsTable.status, "gagne"))).returning({ id: leadsTable.id });
  const diagnostics = await db.delete(diagnosticsTable).where(lt(diagnosticsTable.createdAt, limit)).returning({ id: diagnosticsTable.id });
  if (leads.length || diagnostics.length) await audit("système", "purge_conservation", `${leads.length} prospect(s), ${diagnostics.length} diagnostic(s)`);
}
