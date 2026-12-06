/**
 * Shared client-side hardening helpers.
 *
 * `resolveInquiryEndpoint` is the only place a build-time-configured URL is
 * turned into a network request, so it is the right place to enforce the
 * allowlist. A misconfigured (or tampered-with) VITE_INQUIRY_ENDPOINT must not
 * be able to turn the public contact form into a data-exfiltration gadget that
 * posts visitor contact details to an arbitrary third-party host.
 */

/** Hosts we are willing to POST inquiry data to. Keep in sync with CSP connect-src. */
const ALLOWED_ENDPOINT_HOSTS = [
  /(^|\.)leadconnectorhq\.com$/i,
  /(^|\.)msgsndr\.com$/i,
  /(^|\.)gohighlevel\.com$/i,
  /(^|\.)highlevel\.com$/i,
];

/** Returns the endpoint if it is a well-formed HTTPS URL on an allowlisted host. */
export function resolveInquiryEndpoint(raw: string | undefined | null): string {
  const value = (raw || "").trim();
  if (!value) return "";
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return "";
  }
  if (url.protocol !== "https:") return "";
  if (url.username || url.password) return ""; // never embed credentials in a URL
  if (!ALLOWED_ENDPOINT_HOSTS.some((re) => re.test(url.hostname))) return "";
  return url.toString();
}

/** Clamp free-text input so a visitor (or a bot) cannot post unbounded payloads. */
export function clamp(value: string, max: number): string {
  return value.length > max ? value.slice(0, max) : value;
}

/**
 * Honeypot + timing guard for the public inquiry form.
 * Returns true when the submission looks automated and should be dropped.
 * The caller still shows the success state so bots learn nothing.
 */
export function looksAutomated(honeypot: string, mountedAt: number, now = Date.now()): boolean {
  if (honeypot.trim() !== "") return true;
  return now - mountedAt < 2_500;
}
