import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL doit être défini.",
  );
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 10 });
// Une connexion inactive coupée (redémarrage de la base) ne doit pas arrêter le processus.
pool.on("error", (err) => console.error(JSON.stringify({ level: "error", msg: "pg_pool", error: err.message })));
export const db = drizzle(pool, { schema });

export * from "./schema";
