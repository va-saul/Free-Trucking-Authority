export interface CarrierData {
  usdotNumber: string;
  entityType: string;
  mcNumber: string;
  legalName: string;
  dbaName: string;
  physicalAddress: string;
  mailingAddress: string;
  phone: string;
  powerUnits: string;
  mcs150LastUpdate: string;
  oos: string;
  mileage: string;
}

/** Looks up a carrier through our own /api/carrier function (official FMCSA data). */
export async function lookupCarrier(identifier: string, type: "dot" | "mc" = "dot"): Promise<CarrierData> {
  const res = await fetch(`/api/carrier?type=${type}&id=${encodeURIComponent(identifier)}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    throw new Error(data.error || `Carrier data for ${type.toUpperCase()} ${identifier} not found.`);
  }
  return data as CarrierData;
}

// Kept for backward compatibility.
export async function lookupDOT(usdotNumber: string): Promise<CarrierData> {
  return lookupCarrier(usdotNumber, "dot");
}
