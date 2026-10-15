// Vercel serverless function: GET /api/carrier?type=dot|mc&id=1234567
// Runs on the server, so the FMCSA key is never sent to the browser.
const BASE = "https://mobile.fmcsa.dot.gov/qc/services";

const s = (v: unknown) => (v === null || v === undefined ? "" : String(v).trim());

export default async function handler(req: any, res: any) {
  const key = process.env.FMCSA_API_KEY || process.env.FMCSA_API_Key;
  if (!key) return res.status(500).json({ error: "Lookup is not configured." });

  const type = req.query?.type === "mc" ? "mc" : "dot";
  const id = s(req.query?.id).replace(/\D/g, "");
  if (!id || id.length > 10) {
    return res.status(400).json({ error: "Enter a valid number (digits only)." });
  }

  try {
    const url =
      type === "dot"
        ? `${BASE}/carriers/${id}?webKey=${encodeURIComponent(key)}`
        : `${BASE}/carriers/docket-number/${id}?webKey=${encodeURIComponent(key)}`;
    const r = await fetch(url, { headers: { Accept: "application/json" } });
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
        const d = await fetch(`${BASE}/carriers/${id}/docket-numbers?webKey=${encodeURIComponent(key)}`);
        if (d.ok) {
          const dj: any = await d.json();
          const list = Array.isArray(dj?.content) ? dj.content : [];
          const hit = list.map((x: any) => x?.docketNumber ?? x).find((x: any) => x);
          mc = s(hit?.docketNumber ?? hit);
        }
      } catch { /* ignore */ }
    }

    const addr = (st: unknown, city: unknown, state: unknown, zip: unknown) =>
      [s(st), [s(city), s(state)].filter(Boolean).join(", "), s(zip)].filter(Boolean).join(" ");

    res.setHeader("Cache-Control", "s-maxage=300");
    return res.status(200).json({
      usdotNumber: s(c.dotNumber) || id,
      entityType: s(c.carrierOperation?.carrierOperationDesc ?? c.censusTypeId?.censusTypeDesc),
      mcNumber: mc,
      legalName: s(c.legalName),
      dbaName: s(c.dbaName),
      physicalAddress: addr(c.phyStreet, c.phyCity, c.phyState, c.phyZipcode),
      mailingAddress: addr(c.mailingStreet, c.mailingCity, c.mailingState, c.mailingZipcode),
      phone: s(c.telephone),
      powerUnits: s(c.totalPowerUnits),
      mcs150LastUpdate: s(c.mcs150FormDate ?? c.mcs150Date),
      oos: s(c.oosDate) ? `Out of service since ${s(c.oosDate)}` : s(c.allowedToOperate) === "N" ? "Not allowed to operate" : "None on record",
      mileage: s(c.mcs150Mileage),
    });
  } catch {
    return res.status(502).json({ error: "Lookup failed. Please try again." });
  }
}
