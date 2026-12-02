import express, { type Express } from "express";
import { validateContactSubmission } from "./contact.js";
import { publicPlatformScript } from "./_core/publicConfig.js";
import path from "node:path";

/** Register only the HTTP endpoints used by the public portfolio on Vercel. */
export function registerVercelRoutes(app: Express) {
  app.disable("x-powered-by");

  const publicDir = path.join(process.cwd(), "public");
  app.use(express.static(publicDir));

  app.use(
    "/api/contact",
    express.json({ limit: "32kb" }),
    express.urlencoded({ limit: "32kb", extended: true })
  );
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

  app.post("/api/contact", (req, res) => {
    const submission = validateContactSubmission(req.body);
    if (!submission) {
      return res.status(400).json({
        ok: false,
        message: "Please check your name, email, and message.",
      });
    }
    if (submission.website) return res.status(200).json({ ok: true, ignored: true });
    return res.status(200).json({ ok: true, submission });
  });

  app.get("/api/contact/config", (_req, res) => {
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) return res.status(503).json({ ok: false });
    res.set("Cache-Control", "no-store").json({ accessKey });
  });

  app.get("/api/platform/config.js", (_req, res) => {
    res
      .set("Cache-Control", "no-store")
      .type("application/javascript")
      .send(publicPlatformScript());
  });

  // SPA fallback for "/" and any Wouter client-side routes (must stay last)
  app.get("*", (_req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
  });
}