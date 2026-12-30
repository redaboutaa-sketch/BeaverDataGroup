import { defineConfig } from "drizzle-kit";
import path from "path";

// Seul `push` (développement local) se connecte à une base ; `generate` n'en a pas besoin.
export default defineConfig({
  schema: path.join(__dirname, "./src/schema/index.ts"),
  out: path.join(__dirname, "./migrations"),
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
});
