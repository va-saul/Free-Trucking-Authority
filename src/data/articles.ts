import type { WebArticle } from "./types";
import { ARTICLES_PART_1 } from "./articlesPart1";
import { ARTICLES_PART_2 } from "./articlesPart2";

export const ALL_ARTICLES: WebArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export const ARTICLE_CATEGORIES = [
  "All Topics",
  "Authority Filings",
  "Tax & Plates",
  "Insurance & Cash Flow",
  "Safety & Compliance",
] as const;

export function getArticleBySlug(slug: string): WebArticle | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

/**
 * Curated phrase -> target article/lesson/tool map used by <LinkedProse>
 * to turn high-value short-tail and long-tail keywords inside body copy
 * and FAQ answers into real crawlable <a href="..."> links.
 * Ordered longest-first so multi-word long-tail phrases match cleanly first.
 */
export const INLINE_KEYWORD_LINKS: { phrase: string; to: string; title: string }[] = [
  {
    phrase: "Nation's Largest Fuel Discount Network",
    to: "/circle-network",
    title: "Circle Network & Fuel Discount Network Guide",
  },
  {
    phrase: "New Entrant Safety Audit",
    to: "/articles/new-entrant-dot-safety-audit-checklist",
    title: "FMCSA New Entrant Safety Audit Checklist",
  },
  {
    phrase: "Driver Qualification File",
    to: "/articles/new-entrant-dot-safety-audit-checklist",
    title: "Driver Qualification File (49 CFR Part 391) Guide",
  },
  {
    phrase: "Drug & Alcohol Consortium",
    to: "/articles/new-entrant-dot-safety-audit-checklist",
    title: "CDL Drug & Alcohol Testing Consortium Guide",
  },
  {
    phrase: "DOT Compliance Binder",
    to: "/articles/new-entrant-dot-safety-audit-checklist",
    title: "Audit-Ready DOT Compliance Binder Guide",
  },
  {
    phrase: "Heavy Vehicle Use Tax",
    to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    title: "IRS Form 2290 Heavy Highway Vehicle Use Tax Guide",
  },
  {
    phrase: "Unified Carrier Registration",
    to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    title: "Annual Unified Carrier Registration (UCR) Guide",
  },
  {
    phrase: "Standard Carrier Alpha Code",
    to: "/articles/scac-code-and-broker-packet-guide",
    title: "SCAC Code & Broker Carrier Packet Guide",
  },
  {
    phrase: "commercial auto liability insurance",
    to: "/articles/commercial-truck-insurance-requirements",
    title: "Commercial Truck Insurance Requirements Guide",
  },
  {
    phrase: "commercial truck insurance",
    to: "/articles/commercial-truck-insurance-requirements",
    title: "Commercial Truck Insurance Requirements Guide",
  },
  {
    phrase: "primary liability insurance",
    to: "/articles/commercial-truck-insurance-requirements",
    title: "Primary Auto Liability & BMC-91 Filing Guide",
  },
  {
    phrase: "apportioned plates",
    to: "/articles/ifta-and-irp-plates-guide",
    title: "IRP Apportioned Plates & IFTA Guide",
  },
  {
    phrase: "operating authority",
    to: "/articles/how-to-get-trucking-authority",
    title: "How to Get Your Own Trucking Operating Authority",
  },
  {
    phrase: "trucking authority",
    to: "/articles/how-to-get-trucking-authority",
    title: "Step-by-Step Trucking Authority Guide",
  },
  {
    phrase: "freight factoring",
    to: "/articles/freight-factoring-vs-quick-pay-guide",
    title: "Freight Factoring vs. Broker Quick-Pay Guide",
  },
  {
    phrase: "double brokering",
    to: "/articles/scac-code-and-broker-packet-guide",
    title: "How to Prevent Double Brokering & Vet Freight Brokers",
  },
  {
    phrase: "Carrier Packet",
    to: "/articles/scac-code-and-broker-packet-guide",
    title: "5-Document Broker Carrier Setup Packet Guide",
  },
  {
    phrase: "Readiness Check",
    to: "/already-applied",
    title: "Free Live FMCSA USDOT & MC Readiness Check",
  },
  {
    phrase: "Circle Network",
    to: "/circle-network",
    title: "Circle Network Fee Waivers & Eligibility",
  },
  {
    phrase: "startup costs",
    to: "/articles/trucking-company-startup-costs-breakdown",
    title: "Trucking Company Startup Costs Breakdown",
  },
  {
    phrase: "process agent",
    to: "/articles/boc-3-process-agent-filing-guide",
    title: "Form BOC-3 Process Agent Guide",
  },
  {
    phrase: "USDOT number",
    to: "/articles/usdot-vs-mc-number-guide",
    title: "USDOT Number vs. MC Number Complete Guide",
  },
  {
    phrase: "MC number",
    to: "/articles/usdot-vs-mc-number-guide",
    title: "MC Operating Authority vs. USDOT Number Guide",
  },
  {
    phrase: "Form 2290",
    to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    title: "IRS Form 2290 Schedule 1 Guide",
  },
  {
    phrase: "Quick-Pay",
    to: "/articles/freight-factoring-vs-quick-pay-guide",
    title: "Broker Quick-Pay vs. Freight Factoring Comparison",
  },
  {
    phrase: "quick-pay",
    to: "/articles/freight-factoring-vs-quick-pay-guide",
    title: "Broker Quick-Pay vs. Freight Factoring Comparison",
  },
  {
    phrase: "MCS-150",
    to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    title: "Biennial Form MCS-150 Update Schedule Guide",
  },
  {
    phrase: "BMC-91",
    to: "/articles/commercial-truck-insurance-requirements",
    title: "Electronic Form BMC-91 Insurance Filing Guide",
  },
  {
    phrase: "BOC-3",
    to: "/articles/boc-3-process-agent-filing-guide",
    title: "What Is Form BOC-3? Process Agents Explained",
  },
  {
    phrase: "IFTA",
    to: "/articles/ifta-and-irp-plates-guide",
    title: "IFTA Fuel Tax License & Quarterly Filing Guide",
  },
  {
    phrase: "SCAC",
    to: "/articles/scac-code-and-broker-packet-guide",
    title: "Standard Carrier Alpha Code (SCAC) Guide",
  },
  {
    phrase: "SAFER",
    to: "/articles/activate-pending-trucking-authority-guide",
    title: "Understanding FMCSA SAFER & Pending Authority Activation",
  },
  {
    phrase: "IRP",
    to: "/articles/ifta-and-irp-plates-guide",
    title: "International Registration Plan (IRP) Plates Guide",
  },
  {
    phrase: "UCR",
    to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    title: "Unified Carrier Registration (UCR) Guide",
  },
  {
    phrase: "LLC",
    to: "/articles/trucking-llc-and-ein-setup-guide",
    title: "Forming a Home-State Trucking LLC & EIN Guide",
  },
  {
    phrase: "EIN",
    to: "/articles/trucking-llc-and-ein-setup-guide",
    title: "IRS EIN Setup Guide for Motor Carriers",
  },
];
