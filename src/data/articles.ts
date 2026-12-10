import type { WebArticle } from "./types";
import { ARTICLES_PART_1 } from "./articlesPart1";
import { ARTICLES_PART_2 } from "./articlesPart2";
import { ARTICLES_PART_3 } from "./articlesPart3";
import { ARTICLES_PART_4 } from "./articlesPart4";

export const ALL_ARTICLES: WebArticle[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
  ...ARTICLES_PART_4,
];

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
    phrase: "MC number lookup",
    to: "/articles/mc-number-lookup-guide",
    title: "MC Number Lookup: How to Check Any Carrier's Authority",
  },
  {
    phrase: "carrier lookup",
    to: "/articles/mc-number-lookup-guide",
    title: "MC Number Lookup: How to Check Any Carrier's Authority",
  },
  {
    phrase: "look up an MC number",
    to: "/articles/mc-number-lookup-guide",
    title: "MC Number Lookup: How to Check Any Carrier's Authority",
  },
  {
    phrase: "check a freight broker",
    to: "/articles/how-to-check-a-freight-broker",
    title: "How to Check a Freight Broker: Credit, Bond & Authority",
  },
  {
    phrase: "freight broker credit",
    to: "/articles/how-to-check-a-freight-broker",
    title: "How to Check a Freight Broker: Credit, Bond & Authority",
  },
  {
    phrase: "broker vetting",
    to: "/articles/how-to-check-a-freight-broker",
    title: "How to Check a Freight Broker: Credit, Bond & Authority",
  },
  {
    phrase: "surety bond",
    to: "/articles/how-to-check-a-freight-broker",
    title: "How to Check a Freight Broker: Credit, Bond & Authority",
  },
  {
    phrase: "double-brokering",
    to: "/articles/how-to-check-a-freight-broker",
    title: "How to Check a Freight Broker: Credit, Bond & Authority",
  },
  {
    phrase: "Drug & Alcohol Clearinghouse",
    to: "/articles/new-entrant-dot-safety-audit-checklist",
    title: "FMCSA New Entrant Safety Audit Checklist",
  },
  {
    phrase: "box truck authority",
    to: "/box-authority",
    title: "Box Truck Authority Setup",
  },
  {
    phrase: "hot shot authority",
    to: "/articles/hot-shot-authority-setup-guide",
    title: "Hot Shot Authority Setup Guide",
  },
  {
    phrase: "Trucking Authority University",
    to: "/university",
    title: "Trucking Authority University free lessons",
  },
  {
    phrase: "free lessons",
    to: "/university",
    title: "Trucking Authority University free lessons",
  },
  {
    phrase: "Web Articles",
    to: "/articles",
    title: "Trucking authority web articles",
  },
  {
    phrase: "cargo insurance",
    to: "/articles/commercial-truck-insurance-requirements",
    title: "Commercial Truck Insurance Requirements",
  },
  {
    phrase: "trucking insurance",
    to: "/articles/commercial-truck-insurance-requirements",
    title: "Commercial Truck Insurance Requirements",
  },
  {
    phrase: "BMC-91X",
    to: "/articles/commercial-truck-insurance-requirements",
    title: "Commercial Truck Insurance Requirements",
  },
  {
    phrase: "HVUT",
    to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    title: "Form 2290, UCR & MCS-150 Filing Guide",
  },
  {
    phrase: "process agents",
    to: "/articles/boc-3-process-agent-filing-guide",
    title: "BOC-3 Filing Guide",
  },
  {
    phrase: "USDOT and MC",
    to: "/articles/usdot-vs-mc-number-guide",
    title: "USDOT vs MC Number Guide",
  },
  {
    phrase: "pending authority",
    to: "/articles/activate-pending-trucking-authority-guide",
    title: "Activate Pending Trucking Authority",
  },
  {
    phrase: "vetting window",
    to: "/articles/activate-pending-trucking-authority-guide",
    title: "Activate Pending Trucking Authority",
  },
  {
    phrase: "start-up costs",
    to: "/articles/trucking-company-startup-costs-breakdown",
    title: "Trucking Company Startup Costs",
  },
  {
    phrase: "trucking LLC",
    to: "/articles/trucking-llc-and-ein-setup-guide",
    title: "Trucking LLC & EIN Setup Guide",
  },
  {
    phrase: "free consultation",
    to: "/contact",
    title: "Request a free filing consultation",
  },
  {
    phrase: "Free Authority Setup",
    to: "/free-authority-setup",
    title: "Free Authority Setup",
  },
  {
    phrase: "authority aging",
    to: "/authority-aging-setup",
    title: "Authority Aging Setup",
  },
  {
    phrase: "start a box truck business",
    to: "/articles/how-to-start-a-box-truck-business",
    title: "How to Start a Box Truck Business: Authority & Filings",
  },
  {
    phrase: "start a trucking company",
    to: "/articles/how-to-start-a-trucking-company",
    title: "How to Start a Trucking Company: 10-Step Guide",
  },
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
    phrase: "free trucking authority",
    to: "/articles/what-is-free-trucking-authority",
    title: "What Is Free Trucking Authority? Plain Definition & Real Cost",
  },
  {
    phrase: "operating authority certificate",
    to: "/articles/activate-pending-trucking-authority-guide",
    title: "Your Operating Authority Certificate & MC Authority Letter",
  },
  {
    phrase: "MC authority letter",
    to: "/articles/activate-pending-trucking-authority-guide",
    title: "How to Read Your MC Authority Letter & Certificate",
  },
  {
    phrase: "how much to start a trucking company",
    to: "/articles/trucking-authority-cost-guide",
    title: "How Much Does Trucking Authority Cost? Complete Fee Breakdown",
  },
  {
    phrase: "trucking authority cost",
    to: "/articles/trucking-authority-cost-guide",
    title: "Trucking Authority Cost: Government Fees vs Processing Fees",
  },
  {
    phrase: "MC authority fees",
    to: "/articles/trucking-authority-cost-guide",
    title: "MC Authority Fees Explained by Tier",
  },
  {
    phrase: "own authority vs lease on",
    to: "/articles/own-authority-vs-lease-on-guide",
    title: "Own Authority vs. Lease On: Full Comparison",
  },
  {
    phrase: "owner operator lease vs own authority",
    to: "/articles/own-authority-vs-lease-on-guide",
    title: "Owner-Operator Lease vs Own Authority Comparison",
  },
  {
    phrase: "hot shot trucking authority",
    to: "/articles/hot-shot-authority-setup-guide",
    title: "Hot Shot Trucking Authority Setup Guide",
  },
  {
    phrase: "hot shot mc number requirements",
    to: "/articles/hot-shot-authority-setup-guide",
    title: "Hot Shot MC Number Requirements Checklist",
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
    phrase: "best trucking factoring",
    to: "/articles/freight-factoring-vs-quick-pay-guide",
    title: "Best Freight Factoring for New Authorities & Owner Operators",
  },
  {
    phrase: "factoring companies for owner operators",
    to: "/articles/freight-factoring-vs-quick-pay-guide",
    title: "Factoring Companies for Owner Operators Compared",
  },
  {
    phrase: "freight factoring for new carriers",
    to: "/articles/freight-factoring-vs-quick-pay-guide",
    title: "Freight Factoring for New Carriers Explained",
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
    phrase: "what is a boc-3",
    to: "/articles/boc-3-process-agent-filing-guide",
    title: "What Is Form BOC-3? Process Agents Explained",
  },
  {
    phrase: "process agent trucking",
    to: "/articles/boc-3-process-agent-filing-guide",
    title: "Trucking Process Agent (Form BOC-3) Guide",
  },
  {
    phrase: "process agent",
    to: "/articles/boc-3-process-agent-filing-guide",
    title: "Form BOC-3 Process Agent Guide",
  },
  {
    phrase: "do I need both USDOT and MC",
    to: "/articles/usdot-vs-mc-number-guide",
    title: "Do You Need Both a USDOT and MC Number?",
  },
  {
    phrase: "usdot number requirements",
    to: "/articles/usdot-vs-mc-number-guide",
    title: "USDOT Number Requirements for Motor Carriers",
  },
  {
    phrase: "USDOT number",
    to: "/articles/usdot-vs-mc-number-guide",
    title: "USDOT Number vs. MC Number Complete Guide",
  },
  {
    phrase: "should I get my own MC number",
    to: "/articles/how-to-get-trucking-authority",
    title: "Should You Get Your Own MC Number? Decision Guide",
  },
  {
    phrase: "get your MC number",
    to: "/articles/usdot-vs-mc-number-guide",
    title: "How to Get an MC Number (Operating Authority)",
  },
  {
    phrase: "get MC number",
    to: "/articles/usdot-vs-mc-number-guide",
    title: "How to Get an MC Number (Operating Authority)",
  },
  {
    phrase: "mc authority not authorized",
    to: "/articles/activate-pending-trucking-authority-guide",
    title: "Why MC Authority Shows Not Authorized & How to Activate",
  },
  {
    phrase: "mc number not active",
    to: "/articles/activate-pending-trucking-authority-guide",
    title: "My MC Number Is Not Active — Activation Fixes",
  },
  {
    phrase: "fmcsa authority pending",
    to: "/articles/activate-pending-trucking-authority-guide",
    title: "FMCSA Authority Pending: What It Means & How to Fix It",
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
    phrase: "MCS-150 biennial update",
    to: "/articles/trucking-compliance-calendar-guide",
    title: "MCS-150 Biennial Update Deadline Calendar",
  },
  {
    phrase: "MCS-150 update",
    to: "/articles/trucking-compliance-calendar-guide",
    title: "When Is My MCS-150 Update Due?",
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
    phrase: "IFTA quarterly filing",
    to: "/articles/trucking-compliance-calendar-guide",
    title: "IFTA Quarterly Filing Deadlines Calendar",
  },
  {
    phrase: "trucking compliance calendar",
    to: "/articles/trucking-compliance-calendar-guide",
    title: "Trucking Compliance Calendar: All Recurring Deadlines",
  },
  {
    phrase: "compliance calendar",
    to: "/articles/trucking-compliance-calendar-guide",
    title: "Build Your Trucking Compliance Calendar",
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
    phrase: "UCR renewal deadline",
    to: "/articles/trucking-compliance-calendar-guide",
    title: "UCR Renewal Deadline & Power-Unit Bracket Rules",
  },
  {
    phrase: "UCR renewal",
    to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    title: "Unified Carrier Registration (UCR) Renewal Guide",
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
