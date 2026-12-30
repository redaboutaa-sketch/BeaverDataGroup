import app from "./app";
import { logger } from "./lib/logger";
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

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
});
