import { Router, type IRouter } from "express";
import healthRouter from "./health";
import publicRouter from "./public";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.get("/health", (_req, res) => { res.json({ status: "ok" }); });
router.use("/admin", adminRouter);
router.use(publicRouter);
router.use((_req, res) => { res.status(404).json({ error: "Ressource introuvable" }); });

export default router;
