import { Router, type IRouter } from "express";
import { HealthCheckResponse } from "@workspace/api-zod";
import { pool } from "@workspace/db";

const router: IRouter = Router();

/** « ok » signifie que l'API répond et que la base est joignable. */
router.get(["/health", "/healthz"], async (_req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    await pool.query("select 1");
    res.json(HealthCheckResponse.parse({ status: "ok" }));
  } catch {
    res.status(503).json({ status: "indisponible" });
  }
});

export default router;
