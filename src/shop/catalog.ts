import { SERVICES } from "../brand";

export type ShopItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  type: "package" | "service";
};

/** Ancillary-only (standard) price of a single published service. */
const servicePrice = (id: string): number => {
  const service = SERVICES.find((candidate) => candidate.id === id);
  if (!service) throw new Error(`Unknown service id in catalog: ${id}`);
  return service.standard;
};

/** Package fee = sum of the ancillary-only prices of the services it includes. */
const packagePrice = (...ids: string[]): number =>
  ids.reduce((total, id) => total + servicePrice(id), 0);

const AUTHORITY_ONLY = packagePrice("new-authority");
const EIN_AUTHORITY = packagePrice("ein-assistance", "new-authority");
const COMPLETE_SETUP = packagePrice("llc-setup", "ein-assistance", "new-authority");

/** The 11 services bundled in the Box Truck / Sprinter Van complete setup. */
export const BOX_SERVICE_IDS = [
  "new-authority",
  "llc-setup",
  "ein-assistance",
  "boc-3",
  "scac",
  "form-2290",
  "irp-setup",
  "dot-compliance-binder",
  "ifta-setup",
  "drug-alcohol-consortium",
  "mcs-150",
] as const;

const BOX_COMPLETE = packagePrice(...BOX_SERVICE_IDS);

// Package fees mirror the amounts published on the vehicle-specific pages and
// are built from the Oct 2026 Ancillary Services Price List (ancillary-only tier).
export const AUTHORITY_PACKAGES: ShopItem[] = [
  { id: "semi-authority-only", name: "Semi — Authority Only", description: "Professional authority application", price: AUTHORITY_ONLY, type: "package" },
  { id: "semi-ein-authority", name: "Semi — EIN + Authority", description: "EIN assistance and authority application", price: EIN_AUTHORITY, type: "package" },
  { id: "semi-complete", name: "Semi — LLC + EIN + Authority", description: "LLC, EIN and authority setup", price: COMPLETE_SETUP, type: "package" },
  { id: "hotshot-authority-only", name: "Hot Shot — Authority Only", description: "Professional authority application", price: AUTHORITY_ONLY, type: "package" },
  { id: "hotshot-ein-authority", name: "Hot Shot — EIN + Authority", description: "EIN assistance and authority application", price: EIN_AUTHORITY, type: "package" },
  { id: "hotshot-complete", name: "Hot Shot — LLC + EIN + Authority", description: "LLC, EIN and authority setup", price: COMPLETE_SETUP, type: "package" },
  { id: "box-complete", name: "Box Truck / Sprinter Van — Complete Setup", description: "11 applicable setup services for your equipment and operation", price: BOX_COMPLETE, type: "package" },
];

/** Flat-fee Authority Aging Setup: FMCSA authority application + insurance quote. */
export const AUTHORITY_AGING_SETUP: ShopItem = {
  id: "authority-aging-setup",
  name: "Authority Aging Setup",
  description:
    "FMCSA authority application plus a commercial insurance quote — $500 flat QP fee",
  price: 500,
  type: "service",
};

export const SHOP_ITEMS: ShopItem[] = [
  ...AUTHORITY_PACKAGES,
  AUTHORITY_AGING_SETUP,
  ...SERVICES.map((service): ShopItem => ({
    id: `service-${service.id}`,
    name: service.name,
    description: service.blurb,
    price: service.standard,
    type: "service",
  })),
];

export const findShopItem = (id: string) => SHOP_ITEMS.find((item) => item.id === id);
export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number.isInteger(price) ? 0 : 2,
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  }).format(price);
