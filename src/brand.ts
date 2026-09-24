/**
 * Central brand + offer data for Trucking Authority University.
 *
 * Source of truth: "QP TRUCKING SOLUTIONS | TRUCKING AUTHORITY UNIVERSITY —
 * VA Implementation Handbook, September 24 2026" (Appendix B pricing, Step 19
 * form fields, Step 23 contact details, Step 26 homepage order, Step 29
 * lesson categories).
 *
 * OFFER GUARDRAILS (do not change without Brandon's sign-off):
 *  - "FREE for New Authority" waiver is UNRESOLVED -> never published (Step 8/27).
 *  - New authority application Circle pricing is "Confirm" in Appendix B -> shown
 *    as "Confirm with rep", not "Free".
 *  - IRP renewal was not repriced -> keep it off the public schedule.
 *  - Government fees are always separate from QP processing fees.
 *  - No refund terms are published (unresolved in the handbook).
 */

/** Site pages (Handbook Step 25). */
export type View =
  | "home"
  | "setup"
  | "circle"
  | "university"
  | "already-applied"
  | "contact"
  | "privacy"
  | "offer-terms";

export const BRAND = {
  name: "Trucking Authority University",
  parent: "QP Trucking Solutions",
  domain: "FreeAuthority.com",
  tagline: "Free education for the paperwork side of trucking",
  phoneDisplay: "833-ROAD-HOG",
  phoneAltDisplay: "833-762-3464",
  phoneTel: "+18337623464",
  email: "info@QPTrucking.com",
  hours: "Monday–Friday, 9 AM–5 PM ET",
};

/** Appendix B — QP processing fees only. Government fees are separate. */
export type PricingTier = "standard" | "discounted" | "circle";

export interface Service {
  id: string;
  name: string;
  blurb: string;
  standard: number;
  discounted: number;
  /** "free" = published Free in Appendix B; "confirm" = resolve before publishing. */
  circle: "free" | "confirm";
  frequency: "One-time" | "Annual" | "Every 2 years" | "Renewable";
  group: "Business Setup" | "Authority & Filings" | "Tax & Registration" | "Compliance";
}

export const SERVICES: Service[] = [
  {
    id: "llc-setup",
    name: "LLC Setup",
    blurb:
      "Forms your limited liability company with the state, separating business liabilities from personal assets and creating the legal entity your authority is built on.",
    standard: 300,
    discounted: 150,
    circle: "free",
    frequency: "One-time",
    group: "Business Setup",
  },
  {
    id: "ein-assistance",
    name: "EIN Assistance",
    blurb:
      "Obtains an Employer Identification Number from the IRS so your business can open bank accounts and meet tax obligations.",
    standard: 300,
    discounted: 150,
    circle: "free",
    frequency: "One-time",
    group: "Business Setup",
  },
  {
    id: "new-authority",
    name: "New Authority Application",
    blurb:
      "Prepares and submits your USDOT number and operating authority (MC) application with FMCSA — the filing that registers your company as a motor carrier.",
    standard: 300,
    discounted: 150,
    circle: "confirm",
    frequency: "One-time",
    group: "Authority & Filings",
  },
  {
    id: "boc-3",
    name: "BOC-3 Filing",
    blurb:
      "Designates process agents in every state so legal documents can be served on your behalf — required before interstate operating authority is activated.",
    standard: 199,
    discounted: 99,
    circle: "free",
    frequency: "One-time",
    group: "Authority & Filings",
  },
  {
    id: "scac",
    name: "SCAC",
    blurb:
      "Registers your Standard Carrier Alpha Code — the unique code that identifies your company in shipping, intermodal and border-crossing systems.",
    standard: 199,
    discounted: 99,
    circle: "free",
    frequency: "One-time",
    group: "Authority & Filings",
  },
  {
    id: "form-2290",
    name: "Form 2290 Assistance",
    blurb:
      "Helps you prepare the federal Heavy Vehicle Use Tax return (IRS Form 2290) for vehicles with a taxable gross weight of 55,000 lbs or more — filed annually, with the stamped Schedule 1 needed for IRP registration.",
    standard: 300,
    discounted: 150,
    circle: "free",
    frequency: "Annual",
    group: "Tax & Registration",
  },
  {
    id: "irp-setup",
    name: "IRP Setup",
    blurb:
      "Sets up your International Registration Plan account so your apportioned plates are valid across the jurisdictions where you actually run.",
    standard: 499,
    discounted: 249,
    circle: "free",
    frequency: "One-time",
    group: "Tax & Registration",
  },
  {
    id: "ifta-setup",
    name: "IFTA Setup",
    blurb:
      "Opens your International Fuel Tax Agreement account so you can report fuel use across member jurisdictions with one license and one set of decals.",
    standard: 499,
    discounted: 249,
    circle: "free",
    frequency: "One-time",
    group: "Tax & Registration",
  },
  {
    id: "ifta-renewal",
    name: "IFTA Renewal",
    blurb:
      "Renews your IFTA license and decals each year and keeps your quarterly fuel-tax reporting on schedule.",
    standard: 300,
    discounted: 150,
    circle: "free",
    frequency: "Renewable",
    group: "Tax & Registration",
  },
  {
    id: "dot-compliance-pdf",
    name: "DOT Compliance PDF",
    blurb:
      "Our DOT compliance guide in digital form — the reference version of what regulators look for and how to keep it organized.",
    standard: 99,
    discounted: 99,
    circle: "free",
    frequency: "One-time",
    group: "Compliance",
  },
  {
    id: "dot-compliance-binder",
    name: "DOT Compliance Binder",
    blurb:
      "The printed binder that organizes your required compliance records — driver files, maintenance, testing and more — in one audit-ready place.",
    standard: 139,
    discounted: 139,
    circle: "free",
    frequency: "One-time",
    group: "Compliance",
  },
  {
    id: "drug-alcohol-consortium",
    name: "Drug & Alcohol Consortium",
    blurb:
      "Enrolls you in a DOT-compliant random testing program, as required under 49 CFR Part 382 for CDL drivers.",
    standard: 399,
    discounted: 199,
    circle: "free",
    frequency: "Annual",
    group: "Compliance",
  },
  {
    id: "mcs-150",
    name: "MCS-150 Update",
    blurb:
      "Files your biennial MCS-150 update with FMCSA so your carrier record — mileage, fleet and contact details — stays current as required every two years.",
    standard: 199,
    discounted: 99,
    circle: "free",
    frequency: "Every 2 years",
    group: "Compliance",
  },
  {
    id: "ucr",
    name: "UCR Registration",
    blurb:
      "Handles your Unified Carrier Registration — the annual registration interstate carriers, brokers and freight forwarders pay in most states.",
    standard: 199,
    discounted: 99,
    circle: "free",
    frequency: "Annual",
    group: "Compliance",
  },
];

export const SERVICE_GROUPS = [
  "Business Setup",
  "Authority & Filings",
  "Tax & Registration",
  "Compliance",
] as const;

export const PRICING_NOTES = [
  "These are QP processing fees only — government fees are separate and are set by the agencies.",
  "The discounted tier is for QP factoring or insurance clients. Circle Network pricing requires factoring plus a preferred insurance vendor.",
  "Circle pricing for new authority applications is being confirmed — ask your QP representative before relying on it.",
  "DOT Compliance PDF and binder are the same price for standard and factoring/insurance clients.",
  "Not every listed service is needed for every carrier — your consultation determines what your operation actually requires, and some services renew annually or biennially.",
];

/** Step 19 — the exact fields the website inquiry form collects. */
export const BUSINESS_STAGES = [
  "Just researching — haven't applied yet",
  "Application in progress",
  "Authority already active",
] as const;

export const TIMEFRAMES = [
  "As soon as possible",
  "Within 1–3 months",
  "3+ months out",
  "Not sure yet",
] as const;

export const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut",
  "Delaware", "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine",
  "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri",
  "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico",
  "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
  "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee",
  "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia",
  "Wisconsin", "Wyoming",
];

/** Step 29 / Step 34 — the four University categories and first lessons. */
export interface Lesson {
  title: string;
  description: string;
}

export interface LessonCategory {
  id: string;
  title: string;
  intro: string;
  lessons: Lesson[];
}

export const LESSON_CATEGORIES: LessonCategory[] = [
  {
    id: "before-applying",
    title: "Before Applying",
    intro: "The decisions that come before any paperwork — and what they really cost.",
    lessons: [
      {
        title: "Authority or lease-on? The launch decision",
        description:
          "The first fork in the road for every new owner-operator: run under your own authority or lease on to an established carrier. What each path means for your pay, your paperwork and your risk.",
      },
      {
        title: "What it really costs to start",
        description:
          "A straight look at startup costs — entity, authority, insurance, plates and the deposits nobody warns you about — so you can budget before you commit.",
      },
      {
        title: "USDOT vs. operating authority",
        description:
          "Two numbers, two different jobs. What a USDOT number does, what an MC number adds, and which one(s) your operation actually needs.",
      },
    ],
  },
  {
    id: "getting-ready",
    title: "Getting Ready",
    intro: "Getting your documents and coverage in order so nothing stalls your application.",
    lessons: [
      {
        title: "Getting insurance-ready",
        description:
          "Why insurers ask what they ask, what makes a new carrier look risky, and how to walk into a quote prepared instead of panicked.",
      },
      {
        title: "Your paperwork readiness checklist",
        description:
          "The documents to have in hand before you touch an application — from your EIN and entity paperwork to vehicle and driver details.",
      },
      {
        title: "BOC-3, explained",
        description:
          "What a process agent actually does, why FMCSA won't activate interstate authority without one, and how the filing works.",
      },
    ],
  },
  {
    id: "first-load",
    title: "First Load",
    intro: "From authority active to money in the bank.",
    lessons: [
      {
        title: "Getting set up to get paid",
        description:
          "The payment side of your first loads: invoicing, quick-pay vs. factoring, and the documents brokers will ask for before they book you.",
      },
      {
        title: "Broker review: protecting your load",
        description:
          "How to check a broker before you haul — authority, credit days and the red flags that suggest a load isn't worth the risk.",
      },
    ],
  },
  {
    id: "running-your-company",
    title: "Running Your Company",
    intro: "The recurring deadlines and habits that keep an active authority healthy.",
    lessons: [
      {
        title: "Build your compliance calendar",
        description:
          "UCR, MCS-150, IFTA, Form 2290, renewals — the deadlines that repeat every year, and a simple calendar that keeps them from sneaking up on you.",
      },
      {
        title: "Understanding the Circle Network offer",
        description:
          "How QP's processing-fee waivers work, who qualifies for each tier, and what Circle Network membership means for your filing costs.",
      },
    ],
  },
];

/** Homepage FAQ — grounded in the published offer only. */
export const FAQS = [
  {
    q: "Is Trucking Authority University a government agency?",
    a: "No. Trucking Authority University is a free education program powered by QP Trucking Solutions, a private company. We are not affiliated with USDOT, FMCSA or any government agency, and you can always file documents directly with the agencies yourself.",
  },
  {
    q: "What does the education cost?",
    a: "Nothing. The lessons, guides and readiness checks on this site are free. If you later want hands-on help with filings, QP Trucking Solutions charges the processing fees published on our pricing page.",
  },
  {
    q: "If I hire QP, what am I paying for?",
    a: "QP processing fees cover preparing and managing your paperwork. Government fees — the amounts charged by FMCSA, the IRS and state agencies — are separate and are paid to those agencies.",
  },
  {
    q: "Do I need every service on the pricing page?",
    a: "No. The right mix depends on your operation — for example, intrastate-only carriers in some states don't need an MC number, and not every carrier needs IFTA or a SCAC. A free consultation determines what actually applies to you.",
  },
  {
    q: "How do the discounted and Circle prices work?",
    a: "The discounted tier applies to QP factoring or insurance clients. Circle Network pricing — which makes most listed processing fees free — requires factoring plus a preferred insurance vendor.",
  },
  {
    q: "I already applied for my authority. Can you still help?",
    a: "Yes. Start on the Already Applied page: run a free readiness check on your USDOT or MC number and see what's typically still needed — BOC-3, insurance filings, UCR, testing programs and more.",
  },
  {
    q: "What happens after I submit the inquiry form?",
    a: "A QP representative will contact you during staffed hours to schedule a free consultation. We never ask for payment or sensitive documents through this website.",
  },
];
