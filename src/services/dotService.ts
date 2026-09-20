/**
 * Carrier lookup – calls our own API (`/api/carrier`), which queries FMCSA
 * server-side. The old implementation called Gemini directly from the browser
 * with an embedded API key, which is unsafe for a public site.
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
  source?: string;
}

export class LookupUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LookupUnavailableError";
  }
}

export async function lookupCarrier(identifier: string, type: "dot" | "mc" = "dot"): Promise<CarrierData> {
  const q = identifier.replace(/\D/g, "");
  if (!q) throw new Error(`Enter a valid ${type === "dot" ? "USDOT" : "MC"} number.`);

  let res: Response;
  try {
    res = await fetch(`/api/carrier?type=${type}&q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(20_000) });
  } catch {
    throw new LookupUnavailableError("Carrier lookup is temporarily unavailable. You can continue and enter your details manually.");
  }

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 404) throw new Error(body.error || `Carrier ${type.toUpperCase()} ${q} was not found.`);
    throw new LookupUnavailableError(body.error || "Carrier lookup is temporarily unavailable. You can continue and enter your details manually.");
  }
  return body as CarrierData;
}

export async function lookupDOT(usdotNumber: string): Promise<CarrierData> {
  return lookupCarrier(usdotNumber, "dot");
}

/** Split "123 MAIN ST, DALLAS, TX 75201" into parts (best effort). */
export function parseAddress(addr: string) {
  const parts = addr.split(",").map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2) return { street: addr, city: "", state: "", zip: "" };
  const stateZip = parts[parts.length - 1];
  const m = stateZip.match(/([A-Z]{2})\s+(\d{5}(?:-\d{4})?)/i);
  return {
    street: parts.slice(0, parts.length - 2).join(", ") || parts[0],
    city: parts[parts.length - 2] || "",
    state: m ? m[1].toUpperCase() : "",
    zip: m ? m[2] : "",
  };
}
