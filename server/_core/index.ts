import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import {
  getHomeVisitCount,
  getLoginActivityStats,
  getLoginCount,
  getUniqueVisitorCount,
  recordAuthenticatedVisit,
  recordHomeVisit,
} from "../db";
import { createContext } from "./context";
import { createCorsMiddleware } from "./cors";
import { clearLegacySessionCookie } from "./cookies";
import { sdk } from "./sdk";

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(createCorsMiddleware());
  app.use(clearLegacySessionCookie());

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  registerStorageProxy(app);
  registerOAuthRoutes(app);

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestamp: Date.now() });
  });

  app.get("/api/metrics/home-visits", async (_req, res) => {
    try {
      const visits = await getHomeVisitCount();
      if (visits === null) {
        res.status(503).json({ error: "metrics_unavailable" });
        return;
      }
      res.setHeader("Cache-Control", "no-store").json({ visits });
    } catch {
      res.status(503).json({ error: "metrics_unavailable" });
    }
  });

  app.get("/api/metrics/login-count", async (_req, res) => {
    try {
      const logins = await getLoginCount();
      if (logins === null) {
        res.status(503).json({ error: "metrics_unavailable" });
        return;
      }
      res.setHeader("Cache-Control", "no-store").json({ logins });
    } catch {
      res.status(503).json({ error: "metrics_unavailable" });
    }
  });

  app.get("/api/metrics/login-activity", async (_req, res) => {
    try {
      const activity = await getLoginActivityStats();
      if (activity === null) {
        res.status(503).json({ error: "metrics_unavailable" });
        return;
      }
      res.setHeader("Cache-Control", "no-store").json({
        ...activity,
        lastLoginAt: activity.lastLoginAt?.toISOString() ?? null,
      });
    } catch {
      res.status(503).json({ error: "metrics_unavailable" });
    }
  });

  app.get("/api/metrics/unique-visitors", async (_req, res) => {
    try {
      const visitors = await getUniqueVisitorCount();
      if (visitors === null) {
        res.status(503).json({ error: "metrics_unavailable" });
        return;
      }
      res.setHeader("Cache-Control", "no-store").json({ visitors });
    } catch {
      res.status(503).json({ error: "metrics_unavailable" });
    }
  });

  app.post("/api/metrics/authenticated-visit", async (req, res) => {
    try {
      const user = await sdk.authenticateRequest(req);
      await recordAuthenticatedVisit(user.id);
      res.setHeader("Cache-Control", "no-store").json({ ok: true });
    } catch {
      res.status(401).json({ error: "authentication_required" });
    }
  });

  app.post("/api/metrics/home-visits", async (_req, res) => {
    try {
      const visits = await recordHomeVisit();
      if (visits === null) {
        res.status(503).json({ error: "metrics_unavailable" });
        return;
      }
      res.setHeader("Cache-Control", "no-store").json({ visits });
    } catch {
      res.status(503).json({ error: "metrics_unavailable" });
    }
  });

  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    }),
  );

  const port = parseInt(process.env.PORT || "3000");
  server.listen(port, () => {
    console.log("[api] server listening");
  });
}

startServer().catch(() => {
  console.error("[api] server failed to start");
});
