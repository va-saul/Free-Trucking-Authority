/**
 * Central site configuration.
 * Everything that is likely to change when the site goes live on a
 * qptrucking.com subdomain lives here so it can be edited in one place.
 */
export const site = {
  name: "Free Trucking Authority",
  shortName: "FTA",
  tagline: "DOT & FMCSA filing services for owner-operators and carriers",
  /** Parent company shown in the header/footer. */
  parent: {
    name: "QP Trucking",
    url: "https://qptrucking.com",
  },
  /** Public URL the app will be served from (used for canonical/OG tags). */
  url: import.meta.env.VITE_SITE_URL || "https://authority.qptrucking.com",
  phone: import.meta.env.VITE_PHONE || "800-555-0199",
  phoneHref: `tel:+1${(import.meta.env.VITE_PHONE || "800-555-0199").replace(/\D/g, "")}`,
  email: import.meta.env.VITE_EMAIL || "compliance@qptrucking.com",
  /** Optional WhatsApp / live chat link. Leave blank to route "Chat" to the contact form. */
  chatUrl: import.meta.env.VITE_CHAT_URL || "",
  hours: "Monday–Friday, 9AM–5PM ET",
  address: import.meta.env.VITE_ADDRESS || "",
};

/**
 * Pricing shown on the site. Government fees are published by FMCSA/UCR.
 * Service fees are placeholders – adjust to your actual pricing.
 */
export const pricing = {
  /** UCR government fees by fleet bracket (2025 & 2026 registration years). */
  ucrGovernmentFee: {
    "0-2": 46,
    "3-5": 138,
    "6-20": 276,
    "21-100": 963,
    "101-1000": 4592,
    "1001+": 44836,
  } as Record<string, number>,
  ucrServiceFee: 99,
  /** FMCSA operating authority filing fee (per authority type). */
  authorityGovernmentFee: 300,
  authorityServiceFee: 150,
  boc3Fee: 79,
  mcs150Fee: 99,
  usdotFee: 149,
};

export const formatUSD = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
