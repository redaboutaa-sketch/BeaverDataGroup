/** Applique les migrations versionnées (lib/db/migrations). Idempotent ; jamais de `push` en production. */
import path from "node:path";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db, pool } from "@workspace/db";
import { logger } from "./lib/logger";

const folder = process.env.MIGRATIONS_DIR ?? path.resolve(import.meta.dirname, "../../../lib/db/migrations");
try {
  await migrate(db, { migrationsFolder: folder });
  logger.info("Migrations à jour");
} catch (err) {
  logger.error({ err }, "Échec des migrations");
  process.exitCode = 1;
} finally {
  await pool.end();
}
