/**
 * Submission store with two interchangeable backends:
 *
 *   • Upstash Redis  – used automatically when UPSTASH_REDIS_REST_URL/TOKEN
 *                      (or KV_REST_API_URL/TOKEN) are set. This is what you
 *                      want on Vercel / any serverless host, where the file
 *                      system is read-only and wiped between invocations.
 *                      Free tier via Vercel Marketplace → Storage → Upstash.
 *   • JSON file      – default for a VPS / Docker / local dev (DATA_DIR).
 *
 * The rest of the server only uses the four exported functions.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

export type SubmissionStatus = "received" | "in_review" | "awaiting_customer" | "filed" | "completed" | "cancelled";
export const STATUSES: SubmissionStatus[] = ["received", "in_review", "awaiting_customer", "filed", "completed", "cancelled"];

export interface SubmissionInput {
  service: string;
  serviceLabel: string;
  contact: { firstName: string; lastName: string; email: string; phone: string };
  data: Record<string, unknown>;
  summary: Record<string, string>;
  consent: boolean;
  meta?: Record<string, unknown>;
}

export interface SubmissionRecord extends SubmissionInput {
  reference: string;
  status: SubmissionStatus;
  createdAt: string;
  updatedAt: string;
  publicNotes?: string;
  internalNotes?: string;
}

type Patch = Partial<Pick<SubmissionRecord, "status" | "publicNotes" | "internalNotes">>;

interface Backend {
  name: string;
  save(rec: SubmissionRecord): Promise<void>;
  get(reference: string): Promise<SubmissionRecord | undefined>;
  list(): Promise<SubmissionRecord[]>;
  put(rec: SubmissionRecord): Promise<void>;
}

/* ------------------------------------------------------------------ */
/* Reference numbers                                                   */
/* ------------------------------------------------------------------ */
const PREFIX: Record<string, string> = {
  usdot: "DOT", "operating-authority": "MC", ucr: "UCR", "mcs-150": "MCS", "boc-3": "BOC",
  "ca-number": "CA", clearinghouse: "DACH", "safety-audit": "AUD", "quick-request": "REQ", contact: "MSG",
};

function makeReference(service: string): string {
  const p = PREFIX[service] || "FTA";
  const d = new Date();
  const ymd = `${d.getFullYear().toString().slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${p}-${ymd}-${rand}`;
}

/* ------------------------------------------------------------------ */
/* Backend 1: JSON file                                                */
/* ------------------------------------------------------------------ */
function fileBackend(): Backend {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const DATA_DIR = process.env.DATA_DIR || path.resolve(__dirname, "..", "data");
  const FILE = path.join(DATA_DIR, "submissions.json");
  let cache: SubmissionRecord[] | null = null;
  let writing: Promise<void> = Promise.resolve();

  const load = (): SubmissionRecord[] => {
    if (cache) return cache;
    try {
      cache = JSON.parse(fs.readFileSync(FILE, "utf8"));
    } catch {
      cache = [];
    }
    return cache!;
  };
  const persist = () => {
    const snapshot = JSON.stringify(cache, null, 2);
    writing = writing.then(async () => {
      await fs.promises.mkdir(DATA_DIR, { recursive: true });
      const tmp = `${FILE}.${process.pid}.tmp`;
      await fs.promises.writeFile(tmp, snapshot, "utf8");
      await fs.promises.rename(tmp, FILE);
    });
    return writing;
  };

  return {
    name: `file:${FILE}`,
    async save(rec) { load().push(rec); await persist(); },
    async get(reference) { return load().find((r) => r.reference.toLowerCase() === reference.toLowerCase()); },
    async list() { return [...load()]; },
    async put(rec) {
      const list = load();
      const i = list.findIndex((r) => r.reference === rec.reference);
      if (i >= 0) list[i] = rec; else list.push(rec);
      await persist();
    },
  };
}

/* ------------------------------------------------------------------ */
/* Backend 2: Upstash Redis (Vercel Marketplace / serverless)          */
/* ------------------------------------------------------------------ */
function redisBackend(url: string, token: string): Backend {
  // Lazy import keeps local/VPS installs from needing network access at boot.
  const client = import("@upstash/redis").then(({ Redis }) => new Redis({ url, token }));
  const KEY = (ref: string) => `fta:sub:${ref.toUpperCase()}`;
  const INDEX = "fta:sub:index"; // sorted set: score = createdAt ms

  return {
    name: "upstash-redis",
    async save(rec) {
      const r = await client;
      await r.set(KEY(rec.reference), rec);
      await r.zadd(INDEX, { score: Date.parse(rec.createdAt), member: rec.reference });
    },
    async get(reference) {
      const r = await client;
      return (await r.get<SubmissionRecord>(KEY(reference))) || undefined;
    },
    async list() {
      const r = await client;
      const refs = await r.zrange<string[]>(INDEX, 0, -1);
      if (refs.length === 0) return [];
      const recs = await r.mget<(SubmissionRecord | null)[]>(...refs.map(KEY));
      return recs.filter((x): x is SubmissionRecord => Boolean(x));
    },
    async put(rec) {
      const r = await client;
      await r.set(KEY(rec.reference), rec);
    },
  };
}

/* ------------------------------------------------------------------ */
/* Backend selection                                                   */
/* ------------------------------------------------------------------ */
function selectBackend(): Backend {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) return redisBackend(url, token);
  if (process.env.VERCEL) {
    // Fail loudly rather than silently losing customer applications.
    return {
      name: "unconfigured",
      async save() { throw new Error("No database configured. Add the Upstash Redis integration in Vercel (Storage → Upstash) and redeploy."); },
      async get() { return undefined; },
      async list() { return []; },
      async put() { throw new Error("No database configured."); },
    };
  }
  return fileBackend();
}

const backend = selectBackend();
export const storeName = backend.name;

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */
export async function saveSubmission(input: SubmissionInput): Promise<SubmissionRecord> {
  let reference = makeReference(input.service);
  while (await backend.get(reference)) reference = makeReference(input.service);
  const now = new Date().toISOString();
  const rec: SubmissionRecord = { ...input, reference, status: "received", createdAt: now, updatedAt: now };
  await backend.save(rec);
  return rec;
}

export async function findSubmission(reference: string): Promise<SubmissionRecord | undefined> {
  return backend.get(reference.trim());
}

export async function listSubmissions(): Promise<SubmissionRecord[]> {
  return (await backend.list()).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function updateSubmission(reference: string, patch: Patch): Promise<SubmissionRecord | undefined> {
  const rec = await findSubmission(reference);
  if (!rec) return undefined;
  if (patch.status && STATUSES.includes(patch.status)) rec.status = patch.status;
  if (typeof patch.publicNotes === "string") rec.publicNotes = patch.publicNotes;
  if (typeof patch.internalNotes === "string") rec.internalNotes = patch.internalNotes;
  rec.updatedAt = new Date().toISOString();
  await backend.put(rec);
  return rec;
}
