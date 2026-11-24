/**
 * Central brand + offer data for Trucking Authority University.
 *
 * Source of truth (pricing): "QP TRUCKING SOLUTIONS — Ancillary Services Price
 * List, October 2026" (2027 QP Ancillary Services Price List). The three
 * published tiers are Circle Network (free processing), Factoring or Insurance
 * (discounted), and Ancillary Only (standard). Content, contact details and
 * page order come from the September 24 2026 VA Implementation Handbook.
 *
 * OFFER GUARDRAILS (do not change without Brandon's sign-off):
 *  - Prices below must match the October 2026 Ancillary Services Price List.
 *  - Circle Network processing is free for every service on that price list.
 *  - Services the list does not cover (IFTA Renewal, DOT Compliance PDF, UCR)
 *    keep their previously published fees until QP reprices them.
 *  - IRP renewal was not repriced -> keep it off the public schedule.
 *  - Government fees are always separate from QP processing fees.
 *  - No refund terms are published (unresolved in the handbook).
 */

/** Site pages (Handbook Step 25 + Web Articles knowledge hub). */
export type View =
  | "home"
  | "cart"
  | "checkout"
  | "box-authority"
  | "about"
  | "setup"
  | "authority-aging"
  | "semi-authority"
  | "hot-shot-authority"
  | "circle"
  | "university"
  | "articles"
  | "already-applied"
  | "contact"
  | "privacy"
  | "offer-terms";

export const BRAND = {
  name: "Trucking Authority University",
  parent: "QP Trucking Solutions",
  domain: "FreeTruckingAuthority.com",
  siteUrl: "https://www.freetruckingauthority.com",
  tagline: "Free education for the paperwork side of trucking",
  phoneDisplay: "833-ROAD-HOG",
  phoneAltDisplay: "833-762-3464",
  phoneTel: "+18337623464",
  email: "info@QPTrucking.com",
  hours: "Monday–Friday, 9 AM–5 PM ET",
  instructorName: "Brandon Bennett",
  instructorImage: "/brandon-bennett.avif",
  logoImage: "/logo.png",
};

/** Oct 2026 Ancillary Services Price List — QP processing fees only. Government fees are separate. */
export type PricingTier = "standard" | "discounted" | "circle";

export interface Service {
  id: string;
  name: string;
  blurb: string;
  standard: number;
  discounted: number;
  /** "free" = published free for Circle Network; "confirm" = resolve before publishing. */
  circle: "free" | "confirm";
  frequency: "One-time" | "Annual" | "Every 2 years" | "Renewable";
  group: "Business Setup" | "Authority & Filings" | "Tax & Registration" | "Compliance";
  articleSlug: string;
  lessonSlug: string;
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
    articleSlug: "trucking-llc-and-ein-setup-guide",
    lessonSlug: "your-paperwork-readiness-checklist",
  },
  {
    id: "ein-assistance",
    name: "EIN Assistance",
    blurb:
      "Obtains an Employer Identification Number from the IRS so your business can open bank accounts and meet tax obligations.",
    standard: 200,
    discounted: 100,
    circle: "free",
    frequency: "One-time",
    group: "Business Setup",
    articleSlug: "trucking-llc-and-ein-setup-guide",
    lessonSlug: "your-paperwork-readiness-checklist",
  },
  {
    id: "new-authority",
    name: "New Authority Application",
    blurb:
      "Prepares and submits your USDOT number and operating authority (MC) application with FMCSA — the filing that registers your company as a motor carrier.",
    standard: 300,
    discounted: 150,
    circle: "free",
    frequency: "One-time",
    group: "Authority & Filings",
    articleSlug: "how-to-get-trucking-authority",
    lessonSlug: "usdot-vs-operating-authority",
  },
  {
    id: "boc-3",
    name: "BOC-3 Filing",
    blurb:
      "Designates process agents in every state so legal documents can be served on your behalf — required before interstate operating authority is activated.",
    standard: 198,
    discounted: 99,
    circle: "free",
    frequency: "One-time",
    group: "Authority & Filings",
    articleSlug: "boc-3-process-agent-filing-guide",
    lessonSlug: "boc-3-explained",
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
    articleSlug: "scac-code-and-broker-packet-guide",
    lessonSlug: "getting-set-up-to-get-paid",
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
    articleSlug: "ucr-mcs-150-form-2290-compliance-guide",
    lessonSlug: "build-your-compliance-calendar",
  },
  {
    id: "irp-setup",
    name: "IRP Setup",
    blurb:
      "Sets up your International Registration Plan account so your apportioned plates are valid across the jurisdictions where you actually run.",
    standard: 298,
    discounted: 149,
    circle: "free",
    frequency: "One-time",
    group: "Tax & Registration",
    articleSlug: "ifta-and-irp-plates-guide",
    lessonSlug: "what-it-really-costs-to-start",
  },
  {
    id: "ifta-setup",
    name: "IFTA Setup",
    blurb:
      "Opens your International Fuel Tax Agreement account so you can report fuel use across member jurisdictions with one license and one set of decals.",
    standard: 298,
    discounted: 149,
    circle: "free",
    frequency: "One-time",
    group: "Tax & Registration",
    articleSlug: "ifta-and-irp-plates-guide",
    lessonSlug: "build-your-compliance-calendar",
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
    articleSlug: "ifta-and-irp-plates-guide",
    lessonSlug: "build-your-compliance-calendar",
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
    articleSlug: "new-entrant-dot-safety-audit-checklist",
    lessonSlug: "build-your-compliance-calendar",
  },
  {
    id: "dot-compliance-binder",
    name: "DOT Compliance Binder",
    blurb:
      "The printed binder that organizes your required compliance records — driver files, maintenance, testing and more — in one audit-ready place.",
    standard: 198,
    discounted: 99,
    circle: "free",
    frequency: "One-time",
    group: "Compliance",
    articleSlug: "new-entrant-dot-safety-audit-checklist",
    lessonSlug: "your-paperwork-readiness-checklist",
  },
  {
    id: "drug-alcohol-consortium",
    name: "Drug & Alcohol Consortium",
    blurb:
      "Enrolls you in a DOT-compliant random testing program, as required under 49 CFR Part 382 for CDL drivers.",
    standard: 398,
    discounted: 199,
    circle: "free",
    frequency: "Annual",
    group: "Compliance",
    articleSlug: "new-entrant-dot-safety-audit-checklist",
    lessonSlug: "build-your-compliance-calendar",
  },
  {
    id: "mcs-150",
    name: "MCS-150 Update",
    blurb:
      "Files your biennial MCS-150 update with FMCSA so your carrier record — mileage, fleet and contact details — stays current as required every two years.",
    standard: 198,
    discounted: 99,
    circle: "free",
    frequency: "Every 2 years",
    group: "Compliance",
    articleSlug: "ucr-mcs-150-form-2290-compliance-guide",
    lessonSlug: "build-your-compliance-calendar",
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
    articleSlug: "ucr-mcs-150-form-2290-compliance-guide",
    lessonSlug: "build-your-compliance-calendar",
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
  "Every service on the October 2026 price list — including the new authority application, LLC formation, EIN, BOC-3, SCAC, Form 2290, IRP, DOT binder, IFTA, Drug & Alcohol Consortium and MCS-150 — is free processing for Circle Network members.",
  "DOT Compliance PDF is $99 in every tier that charges for it; the printed DOT Compliance Binder is $198 standard, $99 for factoring or insurance clients.",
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

/** Step 29 / Step 34 — the four University categories and full clickable lessons. */
export interface Lesson {
  slug: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  readMinutes: number;
  featuredKeywords: { label: string; to: string }[];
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
        slug: "authority-or-lease-on",
        number: "1.1",
        title: "Authority or lease-on? The launch decision",
        description:
          "The first fork in the road for every new owner-operator: run under your own authority or lease on to an established carrier. What each path means for your pay, your paperwork and your risk.",
        image: "/images/lessons/authority-or-lease-on.jpg",
        imageAlt:
          "Owner-operator truck driver standing beside a modern semi-truck at sunrise with dispatch tablet and paperwork folder",
        readMinutes: 7,
        featuredKeywords: [
          { label: "Own Trucking Authority", to: "/articles/how-to-get-trucking-authority" },
          { label: "Startup Costs Breakdown", to: "/articles/trucking-company-startup-costs-breakdown" },
          { label: "Trucking LLC & EIN", to: "/articles/trucking-llc-and-ein-setup-guide" },
        ],
      },
      {
        slug: "what-it-really-costs-to-start",
        number: "1.2",
        title: "What it really costs to start",
        description:
          "A straight look at startup costs — entity, authority, insurance, plates and the deposits nobody warns you about — so you can budget before you commit.",
        image: "/images/lessons/startup-costs.jpg",
        imageAlt:
          "Trucking company startup budget planner with financial laptop, commercial truck keys, and compliance folders on a desk",
        readMinutes: 8,
        featuredKeywords: [
          { label: "Startup Costs", to: "/articles/trucking-company-startup-costs-breakdown" },
          { label: "IRP Apportioned Plates", to: "/articles/ifta-and-irp-plates-guide" },
          { label: "Truck Insurance Cost", to: "/articles/commercial-truck-insurance-requirements" },
        ],
      },
      {
        slug: "usdot-vs-operating-authority",
        number: "1.3",
        title: "USDOT vs. operating authority",
        description:
          "Two numbers, two different jobs. What a USDOT number does, what an MC number adds, and which one(s) your operation actually needs.",
        image: "/images/lessons/usdot-vs-mc.jpg",
        imageAlt:
          "Commercial semi-truck cab door displaying USDOT number, MC authority number, GVW weight rating, and IFTA fuel decal",
        readMinutes: 6,
        featuredKeywords: [
          { label: "USDOT vs MC Number", to: "/articles/usdot-vs-mc-number-guide" },
          { label: "Interstate Authority", to: "/articles/how-to-get-trucking-authority" },
          { label: "Pending Authority Help", to: "/articles/activate-pending-trucking-authority-guide" },
        ],
      },
    ],
  },
  {
    id: "getting-ready",
    title: "Getting Ready",
    intro: "Getting your documents and coverage in order so nothing stalls your application.",
    lessons: [
      {
        slug: "getting-insurance-ready",
        number: "2.1",
        title: "Getting insurance-ready",
        description:
          "Why insurers ask what they ask, what makes a new carrier look risky, and how to walk into a quote prepared instead of panicked.",
        image: "/images/lessons/insurance-ready.jpg",
        imageAlt:
          "Owner-operator meeting with a commercial truck insurance specialist to review primary auto liability and cargo filings",
        readMinutes: 7,
        featuredKeywords: [
          { label: "Commercial Truck Insurance", to: "/articles/commercial-truck-insurance-requirements" },
          { label: "BMC-91 Filing", to: "/articles/activate-pending-trucking-authority-guide" },
          { label: "Circle Preferred Insurance", to: "/circle-network" },
        ],
      },
      {
        slug: "your-paperwork-readiness-checklist",
        number: "2.2",
        title: "Your paperwork readiness checklist",
        description:
          "The documents to have in hand before you touch an application — from your EIN and entity paperwork to vehicle and driver details.",
        image: "/images/lessons/paperwork-checklist.jpg",
        imageAlt:
          "Organized motor carrier compliance binder, EIN and LLC formation checklist, and vehicle registration documents on desk",
        readMinutes: 7,
        featuredKeywords: [
          { label: "LLC & IRS EIN Setup", to: "/articles/trucking-llc-and-ein-setup-guide" },
          { label: "DOT Compliance Binder", to: "/articles/new-entrant-dot-safety-audit-checklist" },
          { label: "IFTA & IRP Accounts", to: "/articles/ifta-and-irp-plates-guide" },
        ],
      },
      {
        slug: "boc-3-explained",
        number: "2.3",
        title: "BOC-3, explained",
        description:
          "What a process agent actually does, why FMCSA won't activate interstate authority without one, and how the filing works.",
        image: "/images/lessons/boc-3-explained.jpg",
        imageAlt:
          "United States interstate map beside official BOC-3 process agent motor carrier filing folder on desk",
        readMinutes: 6,
        featuredKeywords: [
          { label: "BOC-3 Process Agent", to: "/articles/boc-3-process-agent-filing-guide" },
          { label: "Activate Pending MC", to: "/articles/activate-pending-trucking-authority-guide" },
          { label: "FMCSA Registration", to: "/articles/how-to-get-trucking-authority" },
        ],
      },
    ],
  },
  {
    id: "first-load",
    title: "First Load",
    intro: "From authority active to money in the bank.",
    lessons: [
      {
        slug: "getting-set-up-to-get-paid",
        number: "3.1",
        title: "Getting set up to get paid",
        description:
          "The payment side of your first loads: invoicing, quick-pay vs. factoring, and the documents brokers will ask for before they book you.",
        image: "/images/lessons/getting-paid.jpg",
        imageAlt:
          "Owner-operator inside modern semi-truck cab reviewing freight invoice settlement and broker packet documents on laptop",
        readMinutes: 7,
        featuredKeywords: [
          { label: "Freight Factoring vs Quick-Pay", to: "/articles/freight-factoring-vs-quick-pay-guide" },
          { label: "SCAC & Carrier Packet", to: "/articles/scac-code-and-broker-packet-guide" },
          { label: "Fuel Discount Network", to: "/circle-network" },
        ],
      },
      {
        slug: "broker-review-protecting-your-load",
        number: "3.2",
        title: "Broker review: protecting your load",
        description:
          "How to check a broker before you haul — authority, credit days and the red flags that suggest a load isn't worth the risk.",
        image: "/images/lessons/broker-review.jpg",
        imageAlt:
          "Dispatch desk with dual monitors showing freight broker authority verification, credit days to pay, and load route map",
        readMinutes: 7,
        featuredKeywords: [
          { label: "Broker Credit & Double Brokering", to: "/articles/scac-code-and-broker-packet-guide" },
          { label: "Freight Factoring Protection", to: "/articles/freight-factoring-vs-quick-pay-guide" },
          { label: "FMCSA Readiness Lookup", to: "/already-applied" },
        ],
      },
    ],
  },
  {
    id: "running-your-company",
    title: "Running Your Company",
    intro: "The recurring deadlines and habits that keep an active authority healthy.",
    lessons: [
      {
        slug: "build-your-compliance-calendar",
        number: "4.1",
        title: "Build your compliance calendar",
        description:
          "UCR, MCS-150, IFTA, Form 2290, renewals — the deadlines that repeat every year, and a simple calendar that keeps them from sneaking up on you.",
        image: "/images/lessons/compliance-calendar.jpg",
        imageAlt:
          "Annual trucking compliance calendar with quarterly review highlights next to commercial driver inspection logbook and truck keys",
        readMinutes: 8,
        featuredKeywords: [
          { label: "UCR, MCS-150 & Form 2290", to: "/articles/ucr-mcs-150-form-2290-compliance-guide" },
          { label: "Quarterly IFTA Deadlines", to: "/articles/ifta-and-irp-plates-guide" },
          { label: "New Entrant Safety Audit", to: "/articles/new-entrant-dot-safety-audit-checklist" },
        ],
      },
      {
        slug: "understanding-the-circle-network-offer",
        number: "4.2",
        title: "Understanding the Circle Network offer",
        description:
          "How QP's processing-fee waivers work, who qualifies for each tier, and what Circle Network membership means for your filing costs.",
        image: "/images/lessons/circle-network-offer.jpg",
        imageAlt:
          "Commercial semi-truck refueling at a diesel travel center canopy at dusk using a commercial fleet fuel discount card",
        readMinutes: 6,
        featuredKeywords: [
          { label: "Circle Network Tiers", to: "/circle-network" },
          { label: "Processing Fee Schedule", to: "/free-authority-setup" },
          { label: "Factoring & Cash Flow", to: "/articles/freight-factoring-vs-quick-pay-guide" },
        ],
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
