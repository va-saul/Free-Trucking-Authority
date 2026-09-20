export type ServiceKey =
  | "usdot" | "operating-authority" | "ucr" | "mcs-150" | "boc-3" | "ca-number"
  | "clearinghouse" | "safety-audit" | "quick-request" | "contact";

export interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface SubmissionPayload {
  service: ServiceKey;
  serviceLabel: string;
  contact: ContactInfo;
  /** Full form data – stored for the filing team. */
  data: Record<string, unknown>;
  /** Human-readable key/value summary shown in emails and the status page. */
  summary: Record<string, string>;
  consent: boolean;
}

export interface SubmissionResult {
  reference: string;
  createdAt: string;
  status: string;
  /** True when the API was unreachable and the submission was kept locally. */
  offline?: boolean;
}

const LOCAL_KEY = "fta.pendingSubmissions";

function localReference(service: string) {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `${service.toUpperCase().slice(0, 4)}-${ymd}-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
}

export async function submitApplication(payload: SubmissionPayload): Promise<SubmissionResult> {
  try {
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20_000),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || `Submission failed (${res.status})`);
    return body as SubmissionResult;
  } catch (err: any) {
    // 4xx validation errors should surface to the user.
    if (err?.message && !/fetch|network|abort|timeout|Failed/i.test(err.message)) throw err;
    // Otherwise keep it locally so the customer isn't left with nothing.
    const result: SubmissionResult = {
      reference: localReference(payload.service),
      createdAt: new Date().toISOString(),
      status: "pending_sync",
      offline: true,
    };
    try {
      const list = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
      list.push({ ...payload, ...result });
      localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
    } catch { /* ignore quota errors */ }
    return result;
  }
}

export async function checkStatus(reference: string, email: string) {
  const res = await fetch(`/api/submissions/${encodeURIComponent(reference.trim())}?email=${encodeURIComponent(email.trim())}`);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || "Unable to find that application.");
  return body as {
    reference: string; serviceLabel: string; status: string; createdAt: string; updatedAt: string; notes: string; summary: Record<string, string>;
  };
}

export const STATUS_LABELS: Record<string, string> = {
  received: "Received – awaiting review",
  in_review: "In review by a filing specialist",
  awaiting_customer: "Waiting on information from you",
  filed: "Filed with the agency",
  completed: "Completed",
  cancelled: "Cancelled",
  pending_sync: "Saved – will sync when online",
};

/* ---------- small validation helpers shared by all forms ---------- */
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string) => v.replace(/\D/g, "").length >= 10;
export const isZip = (v: string) => /^\d{5}(-\d{4})?$/.test(v.trim());
export const isEIN = (v: string) => /^\d{2}-?\d{7}$/.test(v.trim());
export const isSSN = (v: string) => /^\d{3}-?\d{2}-?\d{4}$/.test(v.trim());
export const isDOT = (v: string) => /^\d{5,8}$/.test(v.replace(/\D/g, ""));

export function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function validateContact(c: ContactInfo) {
  const e: Partial<Record<keyof ContactInfo, string>> = {};
  if (!c.firstName.trim()) e.firstName = "First name is required";
  if (!c.lastName.trim()) e.lastName = "Last name is required";
  if (!isEmail(c.email)) e.email = "Enter a valid email address";
  if (!isPhone(c.phone)) e.phone = "Enter a valid 10-digit phone number";
  return e;
}
