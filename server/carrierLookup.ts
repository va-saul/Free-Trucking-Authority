/**
 * Server-side FMCSA carrier lookup.
 *
 * Order of preference:
 *   1. FMCSA QCMobile API  (free web key: https://mobile.fmcsa.dot.gov/QCDevsite/)
 *   2. FMCSA SAFER Company Snapshot (public HTML page, parsed)
 *   3. Gemini with Google Search grounding (if GEMINI_API_KEY is set)
 *
 * Previously the browser called Gemini directly, which exposed the API key to
 * every visitor. Everything now runs here, behind /api/carrier.
 */
export interface CarrierData {
  usdotNumber: string;
  mcNumber: string;
  entityType: string;
  legalName: string;
  dbaName: string;
  physicalAddress: string;
  mailingAddress: string;
  phone: string;
  powerUnits: string;
  drivers: string;
  mcs150LastUpdate: string;
  mcs150Mileage: string;
  mileageYear: string;
  operatingStatus: string;
  oos: string;
  operationClassification: string[];
  cargoCarried: string[];
  source: "fmcsa-api" | "safer" | "gemini";
}

class LookupError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

const cache = new Map<string, { t: number; data: CarrierData }>();
const TTL = 10 * 60_000;

export async function lookupCarrier(id: string, type: "dot" | "mc"): Promise<CarrierData> {
  const key = `${type}:${id}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.t < TTL) return hit.data;

  const errors: string[] = [];
  for (const fn of [viaFmcsaApi, viaSafer, viaGemini]) {
    try {
      const data = await fn(id, type);
      if (data) {
        cache.set(key, { t: Date.now(), data });
        return data;
      }
    } catch (e: any) {
      if (e instanceof LookupError && e.status === 404) throw e;
      errors.push(e?.message || String(e));
    }
  }
  console.error("[carrier] all lookup methods failed:", errors);
  throw new LookupError("Carrier lookup is temporarily unavailable. You can continue and enter your details manually.");
}

// ---------------------------------------------------------------------------
async function viaFmcsaApi(id: string, type: "dot" | "mc"): Promise<CarrierData | null> {
  const webKey = process.env.FMCSA_WEBKEY;
  if (!webKey) return null;

  const base = "https://mobile.fmcsa.dot.gov/qc/services/carriers";
  const url = type === "dot" ? `${base}/${id}?webKey=${webKey}` : `${base}/docket-number/${id}?webKey=${webKey}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (res.status === 404) throw new LookupError(`No carrier found for ${type.toUpperCase()} ${id}.`, 404);
  if (!res.ok) throw new Error(`FMCSA API ${res.status}`);
  const json: any = await res.json();
  const content = Array.isArray(json.content) ? json.content[0] : json.content;
  const c = content?.carrier;
  if (!c) throw new LookupError(`No carrier found for ${type.toUpperCase()} ${id}.`, 404);

  const dot = String(c.dotNumber || id);
  let mc = "";
  try {
    const dRes = await fetch(`${base}/${dot}/docket-numbers?webKey=${webKey}`, { signal: AbortSignal.timeout(8_000) });
    if (dRes.ok) {
      const d: any = await dRes.json();
      const list = Array.isArray(d.content) ? d.content : [];
      mc = list.map((x: any) => `${x.prefix || "MC"}-${x.docketNumber}`).join(", ");
    }
  } catch { /* optional */ }

  const addr = (a: any, prefix: string) =>
    [c[`${prefix}Street`], c[`${prefix}City`], c[`${prefix}State`], c[`${prefix}Zipcode`]].filter(Boolean).join(", ");

  return {
    usdotNumber: dot,
    mcNumber: mc,
    entityType: [c.carrierOperation?.carrierOperationDesc, c.commonAuthorityStatus === "A" ? "Authorized for Property" : ""].filter(Boolean).join(" · ") || "Carrier",
    legalName: c.legalName || "",
    dbaName: c.dbaName || "",
    physicalAddress: addr(c, "phy"),
    mailingAddress: addr(c, "mailing") || addr(c, "phy"),
    phone: c.telephone || c.phone || "",
    powerUnits: String(c.totalPowerUnits ?? ""),
    drivers: String(c.totalDrivers ?? ""),
    mcs150LastUpdate: c.mcs150Outdated === "Y" ? "OUTDATED" : "",
    mcs150Mileage: "",
    mileageYear: "",
    operatingStatus: c.allowedToOperate === "Y" ? "AUTHORIZED" : c.statusCode === "A" ? "ACTIVE" : "NOT AUTHORIZED / INACTIVE",
    oos: c.oosDate ? `OOS since ${c.oosDate}` : "None",
    operationClassification: [],
    cargoCarried: [],
    source: "fmcsa-api",
  };
}

// ---------------------------------------------------------------------------
async function viaSafer(id: string, type: "dot" | "mc"): Promise<CarrierData | null> {
  const params = new URLSearchParams({
    searchtype: "ANY",
    query_type: "queryCarrierSnapshot",
    query_param: type === "dot" ? "USDOT" : "MC_MX",
    query_string: id,
  });
  const res = await fetch(`https://safer.fmcsa.dot.gov/query.asp?${params}`, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; FreeTruckingAuthority/1.0)" },
    signal: AbortSignal.timeout(12_000),
  });
  if (!res.ok) throw new Error(`SAFER ${res.status}`);
  const html = await res.text();
  if (/Record Not Found|Record Inactive/i.test(html) && !/Legal Name/i.test(html)) {
    throw new LookupError(`No carrier found for ${type.toUpperCase()} ${id}.`, 404);
  }

  const text = (s: string) =>
    s.replace(/<br\s*\/?>/gi, ", ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").replace(/\s,/g, ",").trim();

  const field = (label: string) => {
    const re = new RegExp(`<th[^>]*>\\s*(?:<a[^>]*>)?\\s*${label}\\s*:?\\s*(?:</a>)?\\s*</th>\\s*<td[^>]*>([\\s\\S]*?)</td>`, "i");
    const m = html.match(re);
    return m ? text(m[1]) : "";
  };

  const legalName = field("Legal Name");
  if (!legalName) throw new LookupError(`No carrier found for ${type.toUpperCase()} ${id}.`, 404);

  const checkedList = (section: string) => {
    const idx = html.search(new RegExp(section, "i"));
    if (idx < 0) return [];
    const chunk = html.slice(idx, idx + 8000);
    const out: string[] = [];
    const re = /<td[^>]*class="queryfield"[^>]*>\s*X\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(chunk))) out.push(text(m[1]));
    return out;
  };

  const mileageRaw = field("MCS-150 Mileage \\(Year\\)");
  const mileageMatch = mileageRaw.match(/([\d,]+)\s*\((\d{4})\)/);

  return {
    usdotNumber: field("USDOT Number") || (type === "dot" ? id : ""),
    mcNumber: field("MC/MX/FF Number\\(s\\)") || (type === "mc" ? `MC-${id}` : ""),
    entityType: field("Entity Type"),
    legalName,
    dbaName: field("DBA Name"),
    physicalAddress: field("Physical Address"),
    mailingAddress: field("Mailing Address"),
    phone: field("Phone"),
    powerUnits: field("Power Units"),
    drivers: field("Drivers"),
    mcs150LastUpdate: field("MCS-150 Form Date"),
    mcs150Mileage: mileageMatch ? mileageMatch[1] : mileageRaw,
    mileageYear: mileageMatch ? mileageMatch[2] : "",
    operatingStatus: field("Operating Status") || field("USDOT Status"),
    oos: field("Out of Service Date") || "None",
    operationClassification: checkedList("Operation Classification"),
    cargoCarried: checkedList("Cargo Carried"),
    source: "safer",
  };
}

// ---------------------------------------------------------------------------
async function viaGemini(id: string, type: "dot" | "mc"): Promise<CarrierData | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const { GoogleGenAI, Type } = await import("@google/genai");
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    contents: `Search FMCSA SAFER for ${type === "dot" ? "USDOT" : "MC"} number ${id} and extract the company snapshot.`,
    config: {
      systemInstruction: "Extract carrier details from the FMCSA SAFER Company Snapshot. Return JSON only. If not found set 'error'.",
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          usdotNumber: { type: Type.STRING }, entityType: { type: Type.STRING }, mcNumber: { type: Type.STRING },
          legalName: { type: Type.STRING }, dbaName: { type: Type.STRING }, physicalAddress: { type: Type.STRING },
          mailingAddress: { type: Type.STRING }, phone: { type: Type.STRING }, powerUnits: { type: Type.STRING },
          drivers: { type: Type.STRING }, mcs150LastUpdate: { type: Type.STRING }, operatingStatus: { type: Type.STRING },
          oos: { type: Type.STRING }, mileage: { type: Type.STRING }, error: { type: Type.STRING },
        },
        required: ["legalName"],
      },
    },
  });
  const data = JSON.parse(response.text || "{}");
  if (data.error || !data.legalName || /not found|n\/a/i.test(data.legalName)) {
    throw new LookupError(`No carrier found for ${type.toUpperCase()} ${id}.`, 404);
  }
  return {
    usdotNumber: data.usdotNumber || (type === "dot" ? id : ""),
    mcNumber: data.mcNumber || (type === "mc" ? `MC-${id}` : ""),
    entityType: data.entityType || "",
    legalName: data.legalName,
    dbaName: data.dbaName || "",
    physicalAddress: data.physicalAddress || "",
    mailingAddress: data.mailingAddress || "",
    phone: data.phone || "",
    powerUnits: data.powerUnits || "",
    drivers: data.drivers || "",
    mcs150LastUpdate: data.mcs150LastUpdate || "",
    mcs150Mileage: data.mileage || "",
    mileageYear: "",
    operatingStatus: data.operatingStatus || "",
    oos: data.oos || "None",
    operationClassification: [],
    cargoCarried: [],
    source: "gemini",
  };
}
