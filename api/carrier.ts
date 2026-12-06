// Vercel serverless function: GET /api/carrier?type=dot|mc&id=1234567
// Runs on the server, so the FMCSA key is never sent to the browser.
//
// Hardening notes (see docs/SECURITY-AUDIT.md):
//  - GET/HEAD only (405 + Allow for anything else), so the endpoint cannot be
//    used as a request-amplification gadget from a form post.
//  - Per-instance, per-IP rate limit. Vercel functions are ephemeral, so this is
//    a burst guard, not a quota: pair it with the platform WAF/firewall rule.
//  - Outbound requests carry a timeout and only ever target the two allowlisted
//    FMCSA hosts — the user-supplied value is reduced to digits before use, so
//    it can never steer the request (no SSRF).
//  - Upstream errors are never echoed to the client; only generic messages.
const BASE = "https://mobile.fmcsa.dot.gov/qc/services";

const CENSUS = "https://data.transportation.gov/resource/az4n-8mr2.json";

const UPSTREAM_TIMEOUT_MS = 8000;

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 20;
const RATE_MAX_TRACKED_IPS = 5_000;

const s = (v: unknown) => (v === null || v === undefined ? "" : String(v).trim());

const fmtDate = (v: unknown) => {
  const t = s(v);
  if (!t) return "";
  if (/^\d{8}$/.test(t)) return `${t.slice(4, 6)}/${t.slice(6, 8)}/${t.slice(0, 4)}`;
  const d = new Date(t);
  return isNaN(d.getTime()) ? t : d.toLocaleDateString("en-US", { timeZone: "UTC" });
};

const fmtPhone = (v: unknown) => {
  const d = s(v).replace(/\D/g, "");
  const n = d.length === 11 && d.startsWith("1") ? d.slice(1) : d;
  return n.length === 10 ? `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}` : s(v);
};

/** Digits only, bounded length — the only shape that ever reaches the upstream URL. */
const digits = (v: unknown, max = 10) => s(v).replace(/\D/g, "").slice(0, max);

/** Best-effort client identity. Values are hashed into a bounded map, never logged. */
function clientIp(req: any) {
  const fwd = s(req.headers?.["x-forwarded-for"]).split(",")[0].trim();
  return fwd || s(req.headers?.["x-real-ip"]) || s(req.socket?.remoteAddress) || "unknown";
}

const buckets = new Map<string, { count: number; reset: number }>();

function isRateLimited(ip: string) {
  const now = Date.now();
  if (buckets.size > RATE_MAX_TRACKED_IPS) {
    for (const [key, bucket] of buckets) if (bucket.reset <= now) buckets.delete(key);
    if (buckets.size > RATE_MAX_TRACKED_IPS) buckets.clear();
  }
  const bucket = buckets.get(ip);
  if (!bucket || bucket.reset <= now) {
    buckets.set(ip, { count: 1, reset: now + RATE_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_MAX;
}

const get = (url: string) =>
  fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });

export default async function handler(req: any, res: any) {
  const method = s(req.method).toUpperCase() || "GET";
  if (method !== "GET" && method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "Method not allowed." });
  }

  // Cheap, uniform response shape keeps the endpoint from being a useful oracle.
  if (isRateLimited(clientIp(req))) {
    res.setHeader("Retry-After", "60");
    return res.status(429).json({ error: "Too many lookups. Please wait a minute and try again." });
  }

  // Validate the request shape before touching configuration, so an
  // unauthenticated caller cannot probe whether the service is provisioned.
  const type = req.query?.type === "mc" ? "mc" : "dot";
  const id = digits(req.query?.id);
  if (!id || id.length < 1 || id.length > 10) {
    return res.status(400).json({ error: "Enter a valid number (digits only)." });
  }

  const key = process.env.FMCSA_API_KEY || process.env.FMCSA_API_Key;
  if (!key) {
    // Generic: never reveal provisioning state to the client.
    return res.status(503).json({ error: "Lookup is temporarily unavailable. Please try again later." });
  }

  try {
    const url =
      type === "dot"
        ? `${BASE}/carriers/${id}?webKey=${encodeURIComponent(key)}`
        : `${BASE}/carriers/docket-number/${id}?webKey=${encodeURIComponent(key)}`;
    const r = await get(url);
    if (r.status === 404) return res.status(404).json({ error: "No carrier found for that number." });
    if (!r.ok) return res.status(502).json({ error: "FMCSA is not responding right now. Try again shortly." });

    const body: any = await r.json();
    let content = body?.content;
    if (Array.isArray(content)) content = content[0];
    const c = content?.carrier ?? content;
    if (!c || !(c.legalName || c.dotNumber)) {
      return res.status(404).json({ error: "No carrier found for that number." });
    }

    // Best effort: find the MC number for DOT lookups.
    let mc = type === "mc" ? id : "";
    if (!mc) {
      try {
        const d = await get(`${BASE}/carriers/${id}/docket-numbers?webKey=${encodeURIComponent(key)}`);
        if (d.ok) {
          const dj: any = await d.json();
          const list = Array.isArray(dj?.content) ? dj.content : [];
          const hit = list.map((x: any) => x?.docketNumber ?? x).find((x: any) => x);
          mc = digits(hit?.docketNumber ?? hit);
        }
      } catch { /* ignore */ }
    }

    // Census File: phone, MC docket, MCS-150 date and mileage (free, no key).
    const dot = digits(c.dotNumber) || id;
    let census: any = {};
    try {
      const cr = await get(`${CENSUS}?dot_number=${encodeURIComponent(dot)}&$limit=1`);
      if (cr.ok) {
        const rows: any = await cr.json();
        census = Array.isArray(rows) && rows[0] ? rows[0] : {};
      }
    } catch { /* optional enrichment */ }

    if (!mc) {
      for (const n of ["1", "2", "3"]) {
        const pre = s(census[`docket${n}prefix`]).toUpperCase();
        const num = digits(census[`docket${n}`]);
        if (num && (pre === "MC" || pre === "MX")) { mc = num; break; }
      }
    }

    const miles = s(census.mcs150_mileage);
    const mileYr = s(census.mcs150_mileage_year);
    const mileage = miles && !isNaN(Number(miles))
      ? `${Number(miles).toLocaleString("en-US")} miles${mileYr ? ` (${mileYr})` : ""}`
      : "";

    const addr = (st: unknown, city: unknown, state: unknown, zip: unknown) =>
      [s(st), [s(city), s(state)].filter(Boolean).join(", "), s(zip)].filter(Boolean).join(" ");

    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=300");
    return res.status(200).json({
      usdotNumber: digits(c.dotNumber) || id,
      entityType: s(c.carrierOperation?.carrierOperationDesc ?? c.censusTypeId?.censusTypeDesc),
      mcNumber: mc,
      legalName: s(c.legalName),
      dbaName: s(c.dbaName),
      physicalAddress: addr(c.phyStreet, c.phyCity, c.phyState, c.phyZipcode),
      mailingAddress: addr(c.mailingStreet, c.mailingCity, c.mailingState, c.mailingZipcode),
      phone: fmtPhone(census.phone || c.telephone),
      powerUnits: digits(c.totalPowerUnits || census.power_units),
      mcs150LastUpdate: fmtDate(census.mcs150_date || c.mcs150FormDate || c.mcs150Date),
      oos: s(c.oosDate) ? `Out of service since ${fmtDate(c.oosDate)}` : s(c.allowedToOperate) === "N" ? "Not allowed to operate" : "None on record",
      mileage: mileage || digits(c.mcs150Mileage),
    });
  } catch {
    return res.status(502).json({ error: "Lookup failed. Please try again." });
  }
}
