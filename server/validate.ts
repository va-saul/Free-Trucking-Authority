import type { SubmissionInput } from "./store.js";

const SERVICES = new Set([
  "usdot", "operating-authority", "ucr", "mcs-150", "boc-3", "ca-number", "clearinghouse", "safety-audit", "quick-request", "contact",
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Recursively strip anything that isn't plain JSON-able data & cap sizes. */
function sanitize(v: unknown, depth = 0): unknown {
  if (depth > 6) return undefined;
  if (v === null || typeof v === "boolean" || typeof v === "number") return v;
  if (typeof v === "string") return v.slice(0, 5000);
  if (Array.isArray(v)) return v.slice(0, 200).map((x) => sanitize(x, depth + 1));
  if (typeof v === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v as Record<string, unknown>).slice(0, 100)) {
      const s = sanitize(val, depth + 1);
      if (s !== undefined) out[k.slice(0, 80)] = s;
    }
    return out;
  }
  return undefined;
}

export function validateSubmission(body: any): { ok: true; value: SubmissionInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request body." };

  // Honeypot – bots fill every field.
  if (str(body.website)) return { ok: false, error: "Submission rejected." };

  const service = str(body.service, 40);
  if (!SERVICES.has(service)) return { ok: false, error: "Unknown service." };

  const contact = body.contact || {};
  const firstName = str(contact.firstName, 80);
  const lastName = str(contact.lastName, 80);
  const email = str(contact.email, 160).toLowerCase();
  const phone = str(contact.phone, 40);

  if (!firstName || !lastName) return { ok: false, error: "First and last name are required." };
  if (!EMAIL_RE.test(email)) return { ok: false, error: "A valid email address is required." };
  if (phone.replace(/\D/g, "").length < 10) return { ok: false, error: "A valid phone number is required." };
  if (body.consent !== true) return { ok: false, error: "You must accept the terms to continue." };

  const summaryRaw = sanitize(body.summary) as Record<string, unknown> | undefined;
  const summary: Record<string, string> = {};
  for (const [k, v] of Object.entries(summaryRaw || {})) summary[k] = String(v ?? "").slice(0, 500);

  return {
    ok: true,
    value: {
      service,
      serviceLabel: str(body.serviceLabel, 120) || service,
      contact: { firstName, lastName, email, phone },
      data: (sanitize(body.data) as Record<string, unknown>) || {},
      summary,
      consent: true,
    },
  };
}
