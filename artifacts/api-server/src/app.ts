import express, { type ErrorRequestHandler, type Express } from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
// Deux relais devant l'API : Traefik, puis le serveur web. req.ip est donc bien l'adresse du visiteur.
app.set("trust proxy", Number(process.env.TRUSTED_PROXY_HOPS ?? 2));
// Same-origin only: no CORS headers are emitted.
app.use("/api", helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } } }));
app.use(express.json({ limit: "400kb" }));
app.use("/api", router);

// Never leak internals or request bodies.
// Express recognises error handlers by their four parameters.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const status = typeof err.status === "number" && err.status < 500 ? err.status : 500;
  if (status === 500) req.log.error({ name: err.name, code: err.code, stack: err.stack?.split("\n").slice(1, 6) }, "request failed");
  res.status(status).json({ error: status === 500 ? "Erreur interne du serveur" : "Requête invalide" });
};
app.use(errorHandler);

export default app;
