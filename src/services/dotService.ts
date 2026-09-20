import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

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

export async function lookupCarrier(identifier: string, type: "dot" | "mc" = "dot"): Promise<CarrierData> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  
  const query = type === "dot" 
    ? `Search for USDOT number ${identifier} on FMCSA SAFER.` 
    : `Search for MC number ${identifier} on FMCSA SAFER.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: query,
    config: {
      systemInstruction: "Extract carrier details from FMCSA SAFER Company Snapshot. Return JSON. If not found, set 'error' field.",
      tools: [{ googleSearch: {} }],
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          usdotNumber: { type: Type.STRING },
          entityType: { type: Type.STRING },
          mcNumber: { type: Type.STRING },
          legalName: { type: Type.STRING },
          dbaName: { type: Type.STRING },
          physicalAddress: { type: Type.STRING },
          mailingAddress: { type: Type.STRING },
          phone: { type: Type.STRING },
          powerUnits: { type: Type.STRING },
          mcs150LastUpdate: { type: Type.STRING },
          oos: { type: Type.STRING },
          mileage: { type: Type.STRING },
          error: { type: Type.STRING }
        },
        required: ["legalName"]
      }
    },
  });

  const text = response.text || "{}";
  const data = JSON.parse(text);
  
  if (data.error || !data.legalName || data.legalName.toLowerCase().includes("not found") || data.legalName === "N/A") {
    throw new Error(data.error || `Carrier data for ${type.toUpperCase()} ${identifier} not found.`);
  }

  // Ensure identifier is returned correctly
  if (type === "dot") data.usdotNumber = data.usdotNumber || identifier;
  if (type === "mc") data.mcNumber = data.mcNumber || identifier;

  return data as CarrierData;
}

// Keep lookupDOT for backward compatibility
export async function lookupDOT(usdotNumber: string): Promise<CarrierData> {
  return lookupCarrier(usdotNumber, "dot");
}
