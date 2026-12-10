import { FAQS } from "../brand";
import type { ExternalReference, FaqItem, KeywordLink } from "./types";

export interface PageContentEnrichment {
  shortKeywords: KeywordLink[];
  longKeywords: KeywordLink[];
  externalArticles: ExternalReference[];
  faqs: FaqItem[];
}

export const HOME_SEO_DATA: PageContentEnrichment = {
  shortKeywords: [
    { keyword: "How to Start a Trucking Company", to: "/articles/how-to-start-a-trucking-company" },
    { keyword: "MC Number Lookup", to: "/articles/mc-number-lookup-guide" },
    { keyword: "How to Check a Freight Broker", to: "/articles/how-to-check-a-freight-broker" },
    { keyword: "How to Start a Box Truck Business", to: "/articles/how-to-start-a-box-truck-business" },
    { keyword: "How to Get an MC Number", to: "/articles/how-to-get-trucking-authority" },
    { keyword: "Trucking Authority Guide", to: "/articles/how-to-get-trucking-authority" },
    { keyword: "What Is Free Trucking Authority?", to: "/articles/what-is-free-trucking-authority" },
    { keyword: "Trucking Authority Cost", to: "/articles/trucking-authority-cost-guide" },
    { keyword: "Own Authority vs Lease On", to: "/articles/own-authority-vs-lease-on-guide" },
    { keyword: "Hot Shot Authority Setup", to: "/articles/hot-shot-authority-setup-guide" },
    { keyword: "USDOT vs MC Number", to: "/articles/usdot-vs-mc-number-guide" },
    { keyword: "BOC-3 Process Agent", to: "/articles/boc-3-process-agent-filing-guide" },
    { keyword: "Commercial Truck Insurance", to: "/articles/commercial-truck-insurance-requirements" },
    { keyword: "IFTA & IRP Plates", to: "/articles/ifta-and-irp-plates-guide" },
    { keyword: "UCR, MCS-150 & Form 2290", to: "/articles/ucr-mcs-150-form-2290-compliance-guide" },
    { keyword: "Trucking LLC & EIN", to: "/articles/trucking-llc-and-ein-setup-guide" },
    { keyword: "Freight Factoring Cash Flow", to: "/articles/freight-factoring-vs-quick-pay-guide" },
    { keyword: "New Entrant Safety Audit", to: "/articles/new-entrant-dot-safety-audit-checklist" },
    { keyword: "SCAC & Broker Packet", to: "/articles/scac-code-and-broker-packet-guide" },
  ],
  longKeywords: [
    {
      keyword: "what is free trucking authority and what does 'free' really cover",
      to: "/articles/what-is-free-trucking-authority",
    },
    {
      keyword: "is a USDOT number free while MC operating authority costs a federal fee",
      to: "/articles/what-is-free-trucking-authority",
    },
    {
      keyword: "how to start a trucking company with your own authority step by step",
      to: "/articles/how-to-get-trucking-authority",
    },
    {
      keyword: "own trucking authority vs leasing on to a carrier comparison",
      to: "/university/authority-or-lease-on",
    },
    {
      keyword: "how much does it really cost to start a one-truck authority",
      to: "/articles/trucking-company-startup-costs-breakdown",
    },
    {
      keyword: "why is my FMCSA MC operating authority still showing not authorized",
      to: "/articles/activate-pending-trucking-authority-guide",
    },
    {
      keyword: "quarterly IFTA fuel tax, annual UCR, and biennial MCS-150 calendar",
      to: "/university/build-your-compliance-calendar",
    },
    {
      keyword: "best hot shot authority setup for non-CDL owner-operators",
      to: "/articles/hot-shot-authority-setup-guide",
    },
    {
      keyword: "trucking compliance calendar with IFTA UCR MCS-150 and Form 2290 deadlines",
      to: "/articles/trucking-compliance-calendar-guide",
    },
    {
      keyword: "should I get my own MC number or lease on to a carrier first",
      to: "/articles/own-authority-vs-lease-on-guide",
    },
    {
      keyword: "how freight factoring and preferred insurance waive compliance fees",
      to: "/circle-network",
    },
  ],
  externalArticles: [
    {
      title: "FMCSA Registration & Licensing Official Portal",
      publisher: "FMCSA (U.S. Department of Transportation)",
      url: "https://www.fmcsa.dot.gov/registration",
      summary: "Official federal registration rules for USDOT numbers, operating authority, and biennial updates.",
    },
    {
      title: "FMCSA SAFER System — Public Carrier Snapshot",
      publisher: "FMCSA SAFER",
      url: "https://safer.fmcsa.dot.gov/CompanySnapshot.aspx",
      summary: "Public federal safety and authority snapshot inspected by shippers, brokers, and enforcement.",
    },
    {
      title: "IRS Trucking Tax Center (Form 2290 & EIN Resources)",
      publisher: "Internal Revenue Service (IRS.gov)",
      url: "https://www.irs.gov/businesses/small-businesses-self-employed/trucking-tax-center",
      summary: "Official IRS tax center built specifically for commercial motor carriers and owner-operators.",
    },
  ],
  faqs: [
    ...FAQS,
    {
      q: "What is free trucking authority?",
      a: "Free trucking authority usually means one of two things: a USDOT number, which FMCSA assigns at no charge, or a filing/factoring service that waives its own processing fee when applying for your MC operating authority. The federal authority itself is never free — FMCSA charges a non-refundable registration fee per authority type — and insurance, UCR, plates, and fuel are always separate.",
    },
    {
      q: "What is the exact difference between a USDOT number and an MC operating authority number?",
      a: "A USDOT number identifies your company for safety inspections, crash data, and fleet census tracking, whereas an MC operating authority number grants legal permission to haul regulated freight for hire across state lines. Most interstate owner-operators booking brokered loads need both numbers active.",
    },
    {
      q: "How long does FMCSA take to activate a new motor carrier authority application?",
      a: "Once your FMCSA application is submitted, federal rules require a mandatory vetting/protest window (typically around 21 days), and FMCSA activates your authority only after both an electronic BOC-3 process agent filing and an electronic BMC-91 primary liability insurance filing are on record.",
    },
    {
      q: "Can I read every University lesson and Web Article without signing up or giving my email?",
      a: "Yes. Every lesson in Trucking Authority University, every deep-dive Web Article, and our live USDOT/MC Readiness Check are completely ungated and free to use.",
    },
  ],
};

export const SETUP_SEO_DATA: PageContentEnrichment = {
  shortKeywords: [
    { keyword: "Step-by-Step Authority Guide", to: "/articles/how-to-get-trucking-authority" },
    { keyword: "Authority Cost Breakdown", to: "/articles/trucking-authority-cost-guide" },
    { keyword: "Compliance Deadline Calendar", to: "/articles/trucking-compliance-calendar-guide" },
    { keyword: "Startup Cost Breakdown", to: "/articles/trucking-company-startup-costs-breakdown" },
    { keyword: "LLC & IRS EIN Guide", to: "/articles/trucking-llc-and-ein-setup-guide" },
    { keyword: "BOC-3 Process Agent", to: "/articles/boc-3-process-agent-filing-guide" },
    { keyword: "IRP & IFTA Accounts", to: "/articles/ifta-and-irp-plates-guide" },
    { keyword: "UCR, MCS-150 & Form 2290", to: "/articles/ucr-mcs-150-form-2290-compliance-guide" },
    { keyword: "DOT Safety Audit Binder", to: "/articles/new-entrant-dot-safety-audit-checklist" },
    { keyword: "SCAC Code Guide", to: "/articles/scac-code-and-broker-packet-guide" },
  ],
  longKeywords: [
    {
      keyword: "what it really costs to start a trucking company lesson",
      to: "/university/what-it-really-costs-to-start",
    },
    {
      keyword: "pre-application trucking paperwork readiness checklist",
      to: "/university/your-paperwork-readiness-checklist",
    },
    {
      keyword: "FMCSA commercial auto liability and cargo insurance minimums",
      to: "/articles/commercial-truck-insurance-requirements",
    },
    {
      keyword: "how to waive compliance processing fees in Circle Network",
      to: "/circle-network",
    },
    {
      keyword: "already applied for authority check my FMCSA status now",
      to: "/already-applied",
    },
  ],
  externalArticles: [
    {
      title: "Get Authority to Operate (MC Number) — Official FMCSA Guide",
      publisher: "FMCSA (U.S. Department of Transportation)",
      url: "https://www.fmcsa.dot.gov/registration/get-mc-number-authority-operate",
      summary: "Direct federal filing option and official statutory requirements.",
    },
    {
      title: "IRS Form 2290 Heavy Highway Vehicle Use Tax Overview",
      publisher: "IRS.gov",
      url: "https://www.irs.gov/forms-pubs/about-form-2290",
      summary: "Federal tax schedule for 55,000+ lb commercial vehicles and stamped Schedule 1 rules.",
    },
  ],
  faqs: [
    {
      q: "What is the best order to complete LLC, EIN, USDOT/MC, insurance, and IRP plates?",
      a: "Always start with your home-state LLC and IRS EIN so every agency receives the exact same legal business name. Next, pre-quote commercial truck insurance, submit your USDOT/MC application, post your BOC-3 and insurer BMC-91 during FMCSA's vetting window, and complete Form 2290, IRP Setup, IFTA Setup, UCR, and your CDL Drug & Alcohol Consortium.",
    },
    {
      q: "Are government filing fees included inside the QP Processing Fee Schedule?",
      a: "No. Every dollar amount in the table represents QP's paperwork preparation and management fee only. Statutory government charges set by your Secretary of State, FMCSA, the IRS, UCR, and state IRP/IFTA offices are always separate and go directly to those agencies.",
    },
    {
      q: "How do I get the 50% Discounted or Free Circle Network tier on this schedule?",
      a: "Carriers who use either QP freight factoring OR QP insurance receive the 50% Discounted processing fee on most services. Carriers who BOTH factor with QP AND place insurance through a preferred vendor qualify for the Circle Network, waiving most scheduled processing fees (New Authority Application Circle pricing is confirmed with your rep).",
    },
    {
      q: "Do I have to buy all 14 services as a bundle?",
      a: "Never. Many carriers only need a handful of services—for example, a non-CDL 16,000-lb box truck hauling domestic dry freight generally does not need Form 2290, IRP Setup, IFTA Setup, Drug & Alcohol Consortium, or a SCAC code. Your free consultation maps out only what applies to your truck and lanes.",
    },
    {
      q: "Can I file everything directly with government agencies without hiring QP?",
      a: "Yes, always. QP Trucking Solutions is a private back-office provider, not a government agency. Every University lesson and Web Article on this site teaches how the filings work whether you self-file or hire QP.",
    },
    {
      q: "When do recurring items like UCR, Form 2290, IFTA Renewal, and MCS-150 come due?",
      a: "UCR renews annually prior to January 1; Form 2290 renews annually July 1–August 31 (or the month after first highway use); IFTA credentials renew annually while fuel returns file quarterly; Drug & Alcohol Consortium membership renews annually; and Form MCS-150 updates every two years.",
    },
  ],
};

export const CIRCLE_SEO_DATA: PageContentEnrichment = {
  shortKeywords: [
    { keyword: "Freight Factoring Guide", to: "/articles/freight-factoring-vs-quick-pay-guide" },
    { keyword: "Commercial Insurance Guide", to: "/articles/commercial-truck-insurance-requirements" },
    { keyword: "Full Processing Schedule", to: "/free-authority-setup" },
    { keyword: "Lesson 4.2: Circle Offer", to: "/university/understanding-the-circle-network-offer" },
    { keyword: "Annual Compliance Calendar", to: "/university/build-your-compliance-calendar" },
    { keyword: "Offer Terms", to: "/offer-terms" },
  ],
  longKeywords: [
    {
      keyword: "freight factoring vs broker quick-pay cash flow comparison",
      to: "/articles/freight-factoring-vs-quick-pay-guide",
    },
    {
      keyword: "how commercial truck insurance filings BMC-91 work",
      to: "/articles/commercial-truck-insurance-requirements",
    },
    {
      keyword: "recurring annual UCR, Form 2290, and MCS-150 compliance rules",
      to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    },
    {
      keyword: "trucking company startup budget and working capital breakdown",
      to: "/articles/trucking-company-startup-costs-breakdown",
    },
  ],
  externalArticles: [
    {
      title: "FMCSA Insurance & Financial Responsibility Overview",
      publisher: "FMCSA (U.S. Department of Transportation)",
      url: "https://www.fmcsa.dot.gov/registration/insurance-filing-requirements",
      summary: "Official federal insurance rules for interstate property carriers.",
    },
    {
      title: "IFTA, Inc. Quarterly Fuel Tax Reference",
      publisher: "IFTA, Inc.",
      url: "https://www.iftach.org/",
      summary: "See how state fuel tax rates interact with commercial pump discounts.",
    },
  ],
  faqs: [
    {
      q: "What exact two requirements qualify a carrier for the Circle Network?",
      a: "To qualify for Circle Network membership, your trucking company must (1) factor freight invoices with QP Trucking Solutions AND (2) place commercial truck insurance through a preferred insurance vendor.",
    },
    {
      q: "What if I only factor with QP, or only use QP insurance right now?",
      a: "Using either QP factoring OR QP insurance on its own qualifies your company for the Discounted tier—50% off published processing fees across almost every service on our schedule—plus access to the Nation's Largest Fuel Discount Network.",
    },
    {
      q: "Which processing fees are waived under Circle Network?",
      a: "Published Circle Network waivers cover QP processing fees on New Authority Application, LLC Setup, EIN Assistance, BOC-3 Filing, SCAC, Form 2290 Assistance, IRP Setup, IFTA Setup, IFTA Renewal, DOT Compliance PDF, DOT Compliance Binder, Drug & Alcohol Consortium, MCS-150 Update, and UCR Registration.",
    },
    {
      q: "Does Circle Network waive government agency fees or insurance premiums?",
      a: "No. Statutory government fees (paid to FMCSA, the IRS, UCR, and state agencies) and third-party operating expenses (such as insurance premiums, truck payments, and diesel fuel) are never waived by Circle membership and remain your business expenses.",
    },
    {
      q: "Do existing active carriers qualify for Circle Network, or only startups?",
      a: "Both! Active authorities who switch factoring to QP and insure through a preferred vendor qualify to have recurring QP compliance processing fees (such as UCR, Form 2290 Assistance, IFTA Renewal, Drug Consortium, and MCS-150) waived as Circle members.",
    },
    {
      q: "How can I check today whether my insurer counts as a preferred vendor?",
      a: "Call 833-ROAD-HOG (833-762-3464) during staffed hours or send a quick consultation request on our Contact page—a QP representative can check your tier eligibility in one conversation.",
    },
  ],
};

export const UNIVERSITY_SEO_DATA: PageContentEnrichment = {
  shortKeywords: [
    { keyword: "How to Get Authority", to: "/articles/how-to-get-trucking-authority" },
    { keyword: "USDOT vs MC Number", to: "/articles/usdot-vs-mc-number-guide" },
    { keyword: "BOC-3 Filing Guide", to: "/articles/boc-3-process-agent-filing-guide" },
    { keyword: "Commercial Truck Insurance", to: "/articles/commercial-truck-insurance-requirements" },
    { keyword: "IFTA & IRP Plates", to: "/articles/ifta-and-irp-plates-guide" },
    { keyword: "UCR, MCS-150 & Form 2290", to: "/articles/ucr-mcs-150-form-2290-compliance-guide" },
    { keyword: "Trucking LLC & EIN", to: "/articles/trucking-llc-and-ein-setup-guide" },
    { keyword: "Freight Factoring vs Quick-Pay", to: "/articles/freight-factoring-vs-quick-pay-guide" },
    { keyword: "New Entrant Safety Audit", to: "/articles/new-entrant-dot-safety-audit-checklist" },
    { keyword: "SCAC & Broker Packet", to: "/articles/scac-code-and-broker-packet-guide" },
    { keyword: "Startup Cost Breakdown", to: "/articles/trucking-company-startup-costs-breakdown" },
    { keyword: "Activate Pending Authority", to: "/articles/activate-pending-trucking-authority-guide" },
  ],
  longKeywords: [
    {
      keyword: "free online trucking authority course for owner-operators",
      to: "/university/authority-or-lease-on",
    },
    {
      keyword: "step-by-step paperwork checklist before applying for USDOT and MC",
      to: "/university/your-paperwork-readiness-checklist",
    },
    {
      keyword: "how to spot double-brokering scams and check freight broker credit",
      to: "/university/broker-review-protecting-your-load",
    },
    {
      keyword: "annual trucking compliance calendar for IFTA, UCR, 2290, and MCS-150",
      to: "/university/build-your-compliance-calendar",
    },
    {
      keyword: "pass your first-year FMCSA New Entrant Safety Audit checklist",
      to: "/articles/new-entrant-dot-safety-audit-checklist",
    },
    {
      keyword: "browse all 17 in-depth trucking authority web articles",
      to: "/articles",
    },
  ],
  externalArticles: [
    {
      title: "FMCSA Motor Carrier Safety Planner — Free Federal Guide",
      publisher: "FMCSA (U.S. Department of Transportation)",
      url: "https://csa.fmcsa.dot.gov/safetyplanner/",
      summary: "Official federal safety management handbook for new and established motor carriers.",
    },
    {
      title: "FMCSA Registration & Licensing Knowledge Center",
      publisher: "FMCSA (U.S. Department of Transportation)",
      url: "https://www.fmcsa.dot.gov/registration",
      summary: "Primary statutory rules for USDOT census numbers, MC authority, BOC-3, and insurance.",
    },
    {
      title: "IRS Trucking Tax Center — Tax Rules for Owner-Operators",
      publisher: "Internal Revenue Service (IRS.gov)",
      url: "https://www.irs.gov/businesses/small-businesses-self-employed/trucking-tax-center",
      summary: "Federal tax guidance for heavy highway vehicles, EINs, and business filings.",
    },
  ],
  faqs: [
    {
      q: "Are all 10 lessons in Trucking Authority University free to read without an account?",
      a: "Yes! Every single lesson card on this page opens a full written guide with illustrations, comparison tables, clickable keyword references, and detailed FAQs at zero cost and with no login wall.",
    },
    {
      q: "Which University category should a brand-new driver read first?",
      a: "Start in Category 1 (Before Applying) with Lesson 1.1 ('Authority or lease-on? The launch decision'), Lesson 1.2 ('What it really costs to start'), and Lesson 1.3 ('USDOT vs. operating authority') before spending a single dollar on state or federal filings.",
    },
    {
      q: "What if I already applied for my USDOT/MC number and got stuck?",
      a: "Read Lesson 2.1 ('Getting insurance-ready') and Lesson 2.3 ('BOC-3, explained'), check our Web Article on activating pending authority, and run your USDOT or MC number through our free Readiness Check on the Already Applied page.",
    },
    {
      q: "How are University Lessons connected to the Web Articles hub?",
      a: "University Lessons walk you through each stage of launching and running your company in plain chronological order, while our linked Web Articles go deeper into specific regulatory topics like 49 CFR safety audits, quarterly IFTA math, home-state LLC setup, and SCAC codes.",
    },
    {
      q: "Who teaches the curriculum in Trucking Authority University?",
      a: "Lessons are led by instructor Brandon Bennett as part of Trucking Authority University, the free educational program powered by QP Trucking Solutions.",
    },
    {
      q: "Can I self-file all my authority paperwork using what I learn here?",
      a: "Absolutely. Every lesson links directly to official .gov agency portals alongside our guides so you can self-file with confidence—or ask QP Trucking Solutions to manage filings for published processing fees whenever you prefer hands-on support.",
    },
  ],
};

export const ALREADY_APPLIED_SEO_DATA: PageContentEnrichment = {
  shortKeywords: [
    { keyword: "Activate Pending Authority", to: "/articles/activate-pending-trucking-authority-guide" },
    { keyword: "BOC-3 Process Agent", to: "/articles/boc-3-process-agent-filing-guide" },
    { keyword: "BMC-91 Insurance Guide", to: "/articles/commercial-truck-insurance-requirements" },
    { keyword: "UCR, MCS-150 & Form 2290", to: "/articles/ucr-mcs-150-form-2290-compliance-guide" },
    { keyword: "New Entrant Safety Audit", to: "/articles/new-entrant-dot-safety-audit-checklist" },
    { keyword: "IFTA & IRP Plates", to: "/articles/ifta-and-irp-plates-guide" },
    { keyword: "Carrier Packet & SCAC", to: "/articles/scac-code-and-broker-packet-guide" },
  ],
  longKeywords: [
    {
      keyword: "why does SAFER say NOT AUTHORIZED on my new USDOT number",
      to: "/articles/activate-pending-trucking-authority-guide",
    },
    {
      keyword: "how long after BOC-3 and insurance does MC number activate",
      to: "/university/boc-3-explained",
    },
    {
      keyword: "how to update overdue Form MCS-150 date on FMCSA SAFER",
      to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
    },
    {
      keyword: "what FMCSA inspects during a 12-month New Entrant Safety Audit",
      to: "/articles/new-entrant-dot-safety-audit-checklist",
    },
  ],
  externalArticles: [
    {
      title: "FMCSA SAFER System — Company Snapshot",
      publisher: "FMCSA SAFER",
      url: "https://safer.fmcsa.dot.gov/CompanySnapshot.aspx",
      summary: "Official public census snapshot showing operating status and MCS-150 currency.",
    },
    {
      title: "FMCSA Licensing & Insurance (L&I) Filing Search",
      publisher: "FMCSA L&I",
      url: "https://li-public.fmcsa.dot.gov/",
      summary: "Verify live BOC-3 and electronic BMC-91 insurance filings directly.",
    },
  ],
  faqs: [
    {
      q: "Where does the Free Readiness Check pull my company record from?",
      a: "Our lookup queries live public FMCSA QC / SAFER and U.S. DOT Census records to display your legal name, DBA, entity type, USDOT number, MC docket, address, power units, last MCS-150 update date, operating status, and reported mileage.",
    },
    {
      q: "Why does my lookup say 'Not allowed to operate' or 'NOT AUTHORIZED' right after applying?",
      a: "New interstate authority applications stay unactivated until (1) an authorized process agent files Form BOC-3 electronically, (2) your commercial insurer files Form BMC-91 electronically, and (3) FMCSA finishes its mandatory ~21-day vetting window.",
    },
    {
      q: "Can QP help if I filed my own application and only missed one or two filings?",
      a: "Yes! Many carriers file their initial USDOT/MC form themselves and come to QP solely for BOC-3, UCR, Form 2290, IRP/IFTA setup, Drug & Alcohol Consortium, or a DOT Compliance Binder—you never pay for work you already finished.",
    },
    {
      q: "What if my MCS-150 last updated date is more than two years old?",
      a: "An overdue MCS-150 flags your profile to freight brokers and risks USDOT deactivation. You can file an update free directly in your FMCSA portal or have QP handle your MCS-150 Update ($198 Standard / $99 Factoring or Insurance / Free Circle Network).",
    },
    {
      q: "Why am I getting urgent texts claiming my new USDOT application has a 'critical compliance hold'?",
      a: "Third-party marketing bots scrape public FMCSA filings daily to scare new registrants. Always check your real status using our lookup tool above, FMCSA's .gov sites, or a direct call to 833-ROAD-HOG before paying anyone.",
    },
    {
      q: "Does checking my number here submit anything to FMCSA or sign me up for fees?",
      a: "Never. Looking up your public FMCSA record is 100% read-only, free, and non-binding.",
    },
  ],
};

export const CONTACT_SEO_DATA: PageContentEnrichment = {
  shortKeywords: [
    { keyword: "Processing Fee Schedule", to: "/free-authority-setup" },
    { keyword: "Circle Network Eligibility", to: "/circle-network" },
    { keyword: "Check USDOT / MC Status", to: "/already-applied" },
    { keyword: "University Lesson Library", to: "/university" },
    { keyword: "Trucking Web Articles", to: "/articles" },
    { keyword: "How to Get Authority", to: "/articles/how-to-get-trucking-authority" },
  ],
  longKeywords: [
    {
      keyword: "what it really costs to start a one-truck authority",
      to: "/articles/trucking-company-startup-costs-breakdown",
    },
    {
      keyword: "paperwork checklist before your authority consultation",
      to: "/university/your-paperwork-readiness-checklist",
    },
    {
      keyword: "why pending MC applications stall and how to fix them",
      to: "/articles/activate-pending-trucking-authority-guide",
    },
    {
      keyword: "review published QP Offer Terms and Privacy Policy",
      to: "/offer-terms",
    },
  ],
  externalArticles: [
    {
      title: "FMCSA Registration & Consumer Fraud Protection",
      publisher: "FMCSA (U.S. Department of Transportation)",
      url: "https://www.fmcsa.dot.gov/registration/fraud-alerts",
      summary: "Know how legitimate service providers operate transparently.",
    },
  ],
  faqs: [
    {
      q: "What happens after I submit the consultation inquiry form?",
      a: "A real QP Trucking Solutions representative reviews your home state, business stage, and service interest and reaches out during staffed hours (Monday–Friday, 9 AM–5 PM ET) to walk through what your operation actually needs.",
    },
    {
      q: "Does submitting an inquiry obligate me to buy anything?",
      a: "No. Consultation calls are free, we never ask for credit cards or sensitive identity documents through this website, and paid filing work begins only after you review and sign a service agreement.",
    },
    {
      q: "Which states does QP Trucking Solutions serve?",
      a: "QP works with prospective and active authority owners nationwide across all 50 US states and the District of Columbia.",
    },
    {
      q: "Can I call directly instead of filling out the form?",
      a: "Yes! Tap or dial 833-ROAD-HOG (833-762-3464) during Monday–Friday, 9 AM–5 PM ET, or email info@QPTrucking.com anytime.",
    },
  ],
};

export const AUTHORITY_AGING_SEO_DATA: PageContentEnrichment = {
  shortKeywords: [
    { keyword: "Free Authority Setup", to: "/free-authority-setup" },
    {
      keyword: "Commercial Truck Insurance",
      to: "/articles/commercial-truck-insurance-requirements",
    },
    {
      keyword: "Activate Pending Authority",
      to: "/articles/activate-pending-trucking-authority-guide",
    },
    { keyword: "BOC-3 Process Agent", to: "/articles/boc-3-process-agent-filing-guide" },
    {
      keyword: "Startup Cost Breakdown",
      to: "/articles/trucking-company-startup-costs-breakdown",
    },
    { keyword: "Circle Network", to: "/circle-network" },
  ],
  longKeywords: [
    {
      keyword: "why brokers require 90 days of active MC authority",
      to: "/articles/activate-pending-trucking-authority-guide",
    },
    {
      keyword: "how much commercial truck insurance costs a brand-new authority",
      to: "/articles/commercial-truck-insurance-requirements",
    },
    {
      keyword: "own authority vs leasing on to a carrier while it ages",
      to: "/university/authority-or-lease-on",
    },
    {
      keyword: "what it costs to start a one-truck authority before the first load",
      to: "/articles/trucking-company-startup-costs-breakdown",
    },
    {
      keyword: "FMCSA authority application steps and required filings",
      to: "/articles/how-to-get-trucking-authority",
    },
  ],
  externalArticles: [
    {
      title: "Get Authority to Operate (MC Number) — Official FMCSA Guide",
      publisher: "FMCSA (U.S. Department of Transportation)",
      url: "https://www.fmcsa.dot.gov/registration/get-mc-number-authority-operate",
      summary:
        "The federal rules and direct filing option for motor carrier operating authority.",
    },
    {
      title: "FMCSA Registration & Licensing Portal",
      publisher: "FMCSA (U.S. Department of Transportation)",
      url: "https://www.fmcsa.dot.gov/registration",
      summary:
        "Where USDOT numbers, operating authority and biennial updates are filed and verified.",
    },
  ],
  faqs: [
    {
      q: "What exactly does the $500 Authority Aging Setup include?",
      a: "Two deliverables: your FMCSA authority application, prepared and submitted for you, and a commercial insurance quote built around what your operation needs today. Government filing fees and insurance premiums are separate and are not part of the $500.",
    },
    {
      q: "Why do brokers and insurance companies care how old an authority is?",
      a: "Many major freight brokers and insurance companies want to see an authority that has been active for at least 90 days, and some prefer a full year. A brand-new MC number can be turned away for loads or coverage until it has that history.",
    },
    {
      q: "Do I have to quit my job or park the truck while my authority ages?",
      a: "No. The point of the setup is to let the authority age in the background while you keep your day job or lease on to another carrier. Your own lease, insurance and compliance obligations still apply while you do.",
    },
    {
      q: "Is insurance included in the $500?",
      a: "No. The fee covers the FMCSA authority application and an insurance quote. Any policy you choose is a separate premium paid to the insurance carrier, and coverage is subject to underwriting and eligibility.",
    },
    {
      q: "Will my authority be accepted by every broker once it is 90 days old?",
      a: "No. Broker and insurer requirements vary, and we cannot guarantee that a specific broker, shipper or underwriter will accept your authority. Aging past 90 days clears a common minimum requirement — it does not lock in approval.",
    },
    {
      q: "How is the setup kept affordable?",
      a: "We use the most affordable legal filing and coverage structure available for your situation, and we walk you through it on your consultation call. We don't publish the method because it depends on your operation; what you are paying for is the FMCSA authority application and the insurance quote.",
    },
    {
      q: "What isn't included in the flat fee?",
      a: "Government filing fees, insurance premiums, dispatch, factoring, bookkeeping and ongoing compliance management are not included. Authority also remains subject to FMCSA and state compliance rules while it ages.",
    },
    {
      q: "Can I file the authority application myself instead?",
      a: "Yes. You can file directly with FMCSA at any time — QP Trucking Solutions is a private third-party provider, not a government agency, and the free guides on this site explain the filings whether you self-file or hire us.",
    },
  ],
};
