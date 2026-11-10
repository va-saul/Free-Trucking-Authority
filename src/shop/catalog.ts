import { SERVICES } from "../brand";

export type ShopItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  type: "package" | "service";
};

// Package fees mirror the amounts published on the vehicle-specific pages.
export const AUTHORITY_PACKAGES: ShopItem[] = [
  { id: "semi-authority-only", name: "Semi — Authority Only", description: "Professional authority application", price: 150, type: "package" },
  { id: "semi-ein-authority", name: "Semi — EIN + Authority", description: "EIN assistance and authority application", price: 300, type: "package" },
  { id: "semi-complete", name: "Semi — LLC + EIN + Authority", description: "LLC, EIN and authority setup", price: 450, type: "package" },
  { id: "hotshot-authority-only", name: "Hot Shot — Authority Only", description: "Professional authority application", price: 300, type: "package" },
  { id: "hotshot-ein-authority", name: "Hot Shot — EIN + Authority", description: "EIN assistance and authority application", price: 500, type: "package" },
  { id: "hotshot-complete", name: "Hot Shot — LLC + EIN + Authority", description: "LLC, EIN and authority setup", price: 800, type: "package" },
  { id: "box-complete", name: "Box Truck / Sprinter Van — Complete Setup", description: "11 applicable setup services for your equipment and operation", price: 2887, type: "package" },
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
export const formatPrice = (price: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
