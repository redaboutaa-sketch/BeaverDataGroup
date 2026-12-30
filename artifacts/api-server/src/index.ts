import { pool } from "@workspace/db";
import app from "./app";
import { logger } from "./lib/logger";
import { purgeExpired } from "./lib/retention";
import { seedContent } from "./lib/store";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

try {
  const added = await seedContent();
  if (added) logger.info({ added }, "Initial content inserted");
} catch (err) {
  logger.error({ err }, "Content seeding failed");
}

const purge = () => void purgeExpired().catch((err: unknown) => logger.error({ err }, "Purge failed"));
purge();
setInterval(purge, 24 * 3600 * 1000).unref();

const server = app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
});

/** Arrêt propre : les requêtes en cours se terminent avant la fermeture des connexions à la base. */
process.once("SIGTERM", () => {
  server.close(() => void pool.end().finally(() => process.exit(0)));
  setTimeout(() => process.exit(0), 8000).unref();
});
