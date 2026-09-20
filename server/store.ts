/**
 * JSON-file backed submission store.
 * Zero native dependencies (the original better-sqlite3 dependency failed to
 * build on hosts without a C++ toolchain and was never actually used).
 * Swap this module for a Postgres/MySQL implementation later if needed –
 * the rest of the server only uses the four exported functions.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DATA_DIR || path.resolve(__dirname, "..", "data");
const FILE = path.join(DATA_DIR, "submissions.json");

export type SubmissionStatus = "received" | "in_review" | "awaiting_customer" | "filed" | "completed" | "cancelled";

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

let cache: SubmissionRecord[] | null = null;
let writing: Promise<void> = Promise.resolve();

function load(): SubmissionRecord[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(fs.readFileSync(FILE, "utf8"));
  } catch {
    cache = [];
  }
  return cache!;
}

function persist(): Promise<void> {
  const snapshot = JSON.stringify(cache, null, 2);
  writing = writing.then(async () => {
    await fs.promises.mkdir(DATA_DIR, { recursive: true });
    const tmp = `${FILE}.${process.pid}.tmp`;
    await fs.promises.writeFile(tmp, snapshot, "utf8");
    await fs.promises.rename(tmp, FILE);
  });
  return writing;
}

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

export async function saveSubmission(input: SubmissionInput): Promise<SubmissionRecord> {
  const list = load();
  let reference = makeReference(input.service);
  while (list.some((r) => r.reference === reference)) reference = makeReference(input.service);
  const now = new Date().toISOString();
  const rec: SubmissionRecord = { ...input, reference, status: "received", createdAt: now, updatedAt: now };
  list.push(rec);
  await persist();
  return rec;
}

export async function findSubmission(reference: string): Promise<SubmissionRecord | undefined> {
  return load().find((r) => r.reference.toLowerCase() === reference.toLowerCase());
}

export async function listSubmissions(): Promise<SubmissionRecord[]> {
  return [...load()].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function updateSubmission(
  reference: string,
  patch: Partial<Pick<SubmissionRecord, "status" | "publicNotes" | "internalNotes">>,
): Promise<SubmissionRecord | undefined> {
  const rec = await findSubmission(reference);
  if (!rec) return undefined;
  const allowed: SubmissionStatus[] = ["received", "in_review", "awaiting_customer", "filed", "completed", "cancelled"];
  if (patch.status && allowed.includes(patch.status)) rec.status = patch.status;
  if (typeof patch.publicNotes === "string") rec.publicNotes = patch.publicNotes;
  if (typeof patch.internalNotes === "string") rec.internalNotes = patch.internalNotes;
  rec.updatedAt = new Date().toISOString();
  await persist();
  return rec;
}
