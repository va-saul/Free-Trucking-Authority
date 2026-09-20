/**
 * Free Trucking Authority – Express app (API + static in production)
 *
 * Entry points:
 *   server/index.ts  → long-running Node process (VPS, Docker, `npm start`)
 *   api/index.ts     → Vercel serverless function (all /api/* routes)
 *
 *  POST /api/submissions            – store a form submission (+ email notification)
 *  GET  /api/submissions/:ref       – customer status lookup (ref + email)
 *  GET  /api/admin/submissions      – list all submissions (Bearer ADMIN_TOKEN)
 *  GET  /api/admin/submissions.csv  – CSV export (Bearer ADMIN_TOKEN)
 *  PATCH/api/admin/submissions/:ref – update status (Bearer ADMIN_TOKEN)
 *  GET  /api/carrier?type=dot&q=123 – FMCSA carrier lookup (server-side, no key exposure)
 *  GET  /api/health
 *
 * In production it also serves the built React app from ./dist so the whole
 * site can run as a single Node process behind the qptrucking.com reverse proxy.
 */
import express, { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { saveSubmission, findSubmission, listSubmissions, updateSubmission, storeName } from "./store.js";
import { notifySubmission } from "./mailer.js";
import { lookupCarrier } from "./carrierLookup.js";
import { validateSubmission } from "./validate.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const app = express();

app.disable("x-powered-by");
app.set("trust proxy", true);
app.use(express.json({ limit: "1mb" }));

/** Express 4 doesn't forward rejected promises – wrap async handlers. */
type Handler = (req: Request, res: Response, next: NextFunction) => Promise<unknown> | unknown;
const wrap = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => Promise.resolve(fn(req, res, next)).catch(next);

// ---- Very small in-memory rate limiter (per IP) ---------------------------
const hits = new Map<string, { n: number; t: number }>();
function rateLimit(max: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${req.ip}:${req.path}`;
    const now = Date.now();
    const rec = hits.get(key);
    if (!rec || now - rec.t > windowMs) {
      hits.set(key, { n: 1, t: now });
      return next();
    }
    rec.n += 1;
    if (rec.n > max) return res.status(429).json({ error: "Too many requests. Please try again in a few minutes." });
    next();
  };
}

// ---- Health ---------------------------------------------------------------
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    time: new Date().toISOString(),
    email: Boolean(process.env.SMTP_HOST),
    store: storeName,
    carrierLookup: {
      fmcsaWebKey: Boolean(process.env.FMCSA_WEBKEY),
      gemini: Boolean(process.env.GEMINI_API_KEY),
    },
  });
});

// ---- Carrier lookup -------------------------------------------------------
app.get("/api/carrier", rateLimit(30, 60_000), wrap(async (req, res) => {
  const type = req.query.type === "mc" ? "mc" : "dot";
  const q = String(req.query.q || "").replace(/\D/g, "");
  if (!q) return res.status(400).json({ error: "Enter a USDOT or MC number." });
  try {
    const data = await lookupCarrier(q, type);
    res.json(data);
  } catch (err: any) {
    const status = err?.status || 502;
    res.status(status).json({ error: err?.message || "Carrier lookup is temporarily unavailable." });
  }
}));

// ---- Submissions ----------------------------------------------------------
app.post("/api/submissions", rateLimit(10, 10 * 60_000), wrap(async (req, res) => {
  const result = validateSubmission(req.body);
  if (!result.ok) return res.status(400).json({ error: result.error });

  const record = await saveSubmission({
    ...result.value,
    meta: {
      ip: req.ip,
      userAgent: req.headers["user-agent"] || "",
      referer: req.headers["referer"] || "",
    },
  });

  // Email is best-effort – never block the customer on it.
  notifySubmission(record).catch((e) => console.error("[mail] failed:", e?.message || e));

  res.status(201).json({ reference: record.reference, createdAt: record.createdAt, status: record.status });
}));

app.get("/api/submissions/:ref", rateLimit(20, 60_000), wrap(async (req, res) => {
  const email = String(req.query.email || "").trim().toLowerCase();
  const rec = await findSubmission(req.params.ref);
  if (!rec || !email || rec.contact.email.toLowerCase() !== email) {
    return res.status(404).json({ error: "No application found for that reference number and email." });
  }
  res.json({
    reference: rec.reference,
    service: rec.service,
    serviceLabel: rec.serviceLabel,
    status: rec.status,
    createdAt: rec.createdAt,
    updatedAt: rec.updatedAt,
    notes: rec.publicNotes || "",
    summary: rec.summary,
  });
}));

// ---- Admin ----------------------------------------------------------------
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return res.status(503).json({ error: "ADMIN_TOKEN is not configured on the server." });
  const auth = req.headers.authorization || "";
  if (auth !== `Bearer ${token}`) return res.status(401).json({ error: "Unauthorized" });
  next();
}

app.get("/api/admin/submissions", requireAdmin, wrap(async (_req, res) => {
  res.json(await listSubmissions());
}));

app.get("/api/admin/submissions.csv", requireAdmin, wrap(async (_req, res) => {
  const rows = await listSubmissions();
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = ["reference", "service", "status", "createdAt", "updatedAt", "firstName", "lastName", "email", "phone", "summary", "publicNotes", "internalNotes"];
  const lines = rows.map((r) => [
    r.reference, r.serviceLabel, r.status, r.createdAt, r.updatedAt,
    r.contact.firstName, r.contact.lastName, r.contact.email, r.contact.phone,
    Object.entries(r.summary || {}).map(([k, v]) => `${k}: ${v}`).join(" | "),
    r.publicNotes || "", r.internalNotes || "",
  ].map(esc).join(","));
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="submissions-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.send([header.join(","), ...lines].join("\r\n"));
}));

app.patch("/api/admin/submissions/:ref", requireAdmin, wrap(async (req, res) => {
  const { status, publicNotes, internalNotes } = req.body || {};
  const rec = await updateSubmission(req.params.ref, { status, publicNotes, internalNotes });
  if (!rec) return res.status(404).json({ error: "Not found" });
  res.json(rec);
}));

app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

// ---- Error boundary -------------------------------------------------------
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err?.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON body." });
  console.error("[api] unhandled error:", err?.message || err);
  res.status(500).json({ error: "We couldn't save your request right now. Please call us or try again in a few minutes." });
});

// ---- Static (production, non-serverless hosts) ----------------------------
// On Vercel the CDN serves dist/ directly and only /api/* reaches this app.
const dist = path.resolve(__dirname, "..", "dist");
if (!process.env.VERCEL && fs.existsSync(dist)) {
  app.use(express.static(dist, { maxAge: "1h", index: false }));
  app.get("*", (_req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path.join(dist, "index.html"));
  });
} else if (!process.env.VERCEL) {
  app.get("/", (_req, res) =>
    res.type("text").send("API is running. Build the frontend with `npm run build` to serve it from here, or use the Vite dev server."),
  );
}

export default app;
