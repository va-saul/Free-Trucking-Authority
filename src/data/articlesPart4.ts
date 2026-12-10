import type { WebArticle } from "./types";

/**
 * Search-demand articles added from the OpenSEO keyword audit (Dec 2026):
 *  - "how to start a trucking company"  (~1,300 searches/mo, KD 0)
 *  - "how to start a box truck business" (~720 searches/mo, KD 0)
 * Every fact here is reused from existing site articles so the offer
 * guardrails in brand.ts are respected (no new prices, government fees separate).
 */
export const ARTICLES_PART_4: WebArticle[] = [
  {
    slug: "how-to-start-a-trucking-company",
    category: "Authority Filings",
    title: "How to Start a Trucking Company: 10-Step Guide for New Owner-Operators",
    metaTitle: "How to Start a Trucking Company: 10-Step Guide (2027)",
    metaDescription:
      "Start a trucking company in 10 steps: pick a niche, form an LLC, get USDOT and MC numbers, BOC-3, insurance, plates, and your first loads.",
    excerpt:
      "From choosing your equipment to hauling your first load: the order of operations for launching a trucking company without stalled filings or expensive re-dos.",
    heroImage: "/images/lessons/authority-or-lease-on.jpg",
    heroAlt:
      "New owner-operator reviewing a checklist beside a semi-truck before launching a trucking company",
    heroCaption:
      "Most delays in a trucking startup come from filing steps done out of order, not from the paperwork itself.",
    publishedDate: "2026-12-10",
    updatedDate: "2026-12-10",
    readMinutes: 9,
    quickAnswer:
      "To start a trucking company, (1) choose your equipment and freight niche, (2) decide between your own authority and leasing on, (3) form an LLC, (4) get a free IRS EIN, (5) apply to FMCSA for your USDOT number and MC operating authority, (6) have a process agent file Form BOC-3, (7) bind commercial insurance so your insurer files Form BMC-91, (8) complete UCR, IRP, IFTA and Form 2290 where they apply, (9) set up your safety files and a way to get paid, and (10) book freight only after FMCSA shows your authority as active.",
    keyTakeaways: [
      "The USDOT number is free. The MC operating authority carries FMCSA's registration fee (currently $300 per authority type), and insurance, UCR, plates, and fuel are always separate.",
      "Order matters: lock in your exact LLC name and EIN before applying, so insurance, FMCSA, and state plates all match.",
      "Your authority stays pending until the ~21-day vetting window clears and both BOC-3 and BMC-91 are on file. Do not haul for-hire interstate freight before it shows active.",
      "You can self-file every step, or have QP manage filings at published processing fees. Government fees are always paid separately to the agencies.",
    ],
    diagram: {
      title: "The 10-Step Launch Sequence",
      subtitle: "Complete the steps in order so no filing waits on an upstream document.",
      steps: [
        {
          badge: "Steps 1–2",
          heading: "Plan Your Operation",
          detail:
            "Pick your equipment and freight niche, then decide whether to run your own authority or lease on to a carrier first.",
        },
        {
          badge: "Steps 3–4",
          heading: "Entity & Tax ID",
          detail:
            "Form your LLC and get a free IRS EIN so every agency sees the exact same legal business name.",
        },
        {
          badge: "Steps 5–7",
          heading: "FMCSA Authority",
          detail:
            "Apply for USDOT and MC numbers, file BOC-3, and bind insurance so BMC-91 posts during the vetting window.",
        },
        {
          badge: "Steps 8–10",
          heading: "Compliance & First Load",
          detail:
            "Finish UCR, plates, fuel tax and safety files, set up payment, then book freight once your authority is active.",
        },
      ],
    },
    sections: [
      {
        id: "choose-equipment-and-niche",
        heading: "Step 1: Choose your equipment and freight niche",
        paragraphs: [
          "Your truck decides which rules apply to you. A semi-truck and trailer, a hot shot pickup with a gooseneck, and a 26,000 lb box truck are regulated differently, and each one has a different startup budget and a different pool of loads.",
          "Interstate commercial vehicles at 10,001+ lbs GVWR/GCWR fall under FMCSA safety rules, and for-hire carriers hauling regulated freight for brokers also need MC operating authority. CDL requirements start higher, at 26,001+ lbs, so many non-CDL box trucks and hot shots still need USDOT and MC numbers.",
        ],
        bullets: [
          "Semi-truck: 26,001+ lbs, CDL required, IRP/IFTA apply for interstate work.",
          "Hot shot: often non-CDL, but USDOT and MC still apply when hauling regulated freight across state lines.",
          "Box truck or Sprinter van: usually 10,001–26,000 lbs, often no CDL and no IRP/IFTA when under the thresholds.",
        ],
      },
      {
        id: "own-authority-or-lease-on",
        heading: "Step 2: Decide between your own authority and leasing on",
        paragraphs: [
          "Running under your own authority means you book your own freight, carry your own insurance, and keep more of the gross, but you also own every filing and the cash-flow risk. Leasing on to an established carrier lets you start with less paperwork in exchange for a lower share of the revenue.",
          "Neither path is wrong. Many owner-operators lease on first, learn the business, and file their own authority later. Our own authority vs. lease on comparison walks through gross pay, insurance, filings, and risk side by side.",
        ],
      },
      {
        id: "form-your-llc-and-get-an-ein",
        heading: "Steps 3–4: Form your LLC and get an EIN",
        paragraphs: [
          "Most new carriers form a state LLC to separate personal assets from business liability, then request a free IRS Employer Identification Number. Use the exact same legal name everywhere. A name mismatch between your LLC, FMCSA record, and insurance policy is one of the most common reasons an application stalls.",
          "Open a business bank account in the LLC's name before you pay any fees so every payment and filing is traceable to the company.",
        ],
      },
      {
        id: "apply-for-usdot-and-mc",
        heading: "Step 5: Apply for your USDOT and MC numbers",
        paragraphs: [
          "FMCSA assigns a USDOT number at no charge. It identifies your company for safety inspections, crash data, and fleet records. The MC number grants legal permission to haul regulated freight for hire across state lines, and FMCSA charges a registration fee for it, currently $300 per authority type.",
          "After you submit, your numbers appear in pending status. FMCSA runs a mandatory vetting and protest window of roughly 21 days before the authority can become active.",
        ],
      },
      {
        id: "boc-3-and-insurance",
        heading: "Steps 6–7: File BOC-3 and bind commercial insurance",
        paragraphs: [
          "Two electronic filings activate your authority. A blanket process agent files Form BOC-3, and your insurer files Form BMC-91 or BMC-91X on your behalf. Both must match your exact legal name and docket number.",
          "FMCSA's legal floor for general freight in vehicles of 10,001+ lbs is $750,000 in primary liability, but most brokers require $1,000,000 in auto liability and $100,000 in cargo coverage. Quote insurance before you apply so the policy is ready to bind inside the vetting window.",
        ],
        callout: {
          title: "Check your status before you haul",
          body: "Search your USDOT or MC number in the free carrier lookup on our Already Applied page. Your authority is only ready when FMCSA shows it as active with BOC-3 and insurance on file.",
        },
      },
      {
        id: "plates-fuel-tax-and-ucr",
        heading: "Step 8: UCR, IRP, IFTA, and Form 2290",
        paragraphs: [
          "Which recurring filings you owe depends on your truck. UCR is an annual registration based on your power-unit count. IRP apportioned plates and IFTA fuel tax credentials apply when you operate across jurisdictions in a vehicle over 26,000 lbs, or with three or more axles. IRS Form 2290 applies to trucks at 55,000+ lbs.",
          "Do not buy filings you do not need. A two-axle box truck at 26,000 lbs or less generally does not need IRP, IFTA, or Form 2290.",
        ],
        table: {
          caption: "Which filings apply to which truck",
          headers: ["Filing", "Semi (26,001+ lbs)", "Hot shot", "Box truck (≤ 26,000 lbs)"],
          rows: [
            ["USDOT + MC (interstate, regulated freight)", "Yes", "Yes", "Yes"],
            ["BOC-3 and BMC-91", "Yes", "Yes", "Yes"],
            ["UCR (annual)", "Yes", "Yes", "Yes"],
            ["IRP plates + IFTA", "Yes", "Only above 26,000 lbs or 3+ axles", "Usually no"],
            ["Form 2290", "Yes (55,000+ lbs)", "Only at 55,000+ lbs", "No"],
          ],
        },
      },
      {
        id: "safety-files-and-getting-paid",
        heading: "Steps 9–10: Safety files, getting paid, and your first load",
        paragraphs: [
          "New carriers face an FMCSA New Entrant Safety Audit in the first year, so build your driver qualification, drug and alcohol, hours-of-service, and vehicle maintenance records from day one. CDL operations also need a Drug & Alcohol Clearinghouse consortium.",
          "Plan how you will get paid before the first load. Freight factoring, broker quick-pay, and Net-30 invoicing all affect your cash runway, and a SCAC code is only needed for certain shippers. Vet every broker before you book to avoid double-brokering scams.",
        ],
      },
      {
        id: "how-qp-helps",
        heading: "Do it yourself or get filing help",
        paragraphs: [
          "Every step above can be self-filed on the government portals. If you would rather have a team manage the paperwork, QP Trucking Solutions publishes its processing fees for each service, discounted for factoring or insurance clients and mostly waived in the Circle Network. Government fees are always separate and paid directly to the agencies.",
        ],
      },
    ],
    shortKeywords: [
      { keyword: "How to Get an MC Number", to: "/articles/how-to-get-trucking-authority" },
      { keyword: "Startup Costs Breakdown", to: "/articles/trucking-company-startup-costs-breakdown" },
      { keyword: "Own Authority vs Lease On", to: "/articles/own-authority-vs-lease-on-guide" },
      { keyword: "BOC-3 Filing", to: "/articles/boc-3-process-agent-filing-guide" },
      { keyword: "Truck Insurance Requirements", to: "/articles/commercial-truck-insurance-requirements" },
      { keyword: "Free Carrier Lookup", to: "/already-applied" },
    ],
    longKeywords: [
      { keyword: "how much does it cost to start a one-truck authority", to: "/articles/trucking-company-startup-costs-breakdown" },
      { keyword: "do I need an MC number for a 26000 lb non-CDL box truck", to: "/university/usdot-vs-operating-authority" },
      { keyword: "what to do while my MC authority is still pending", to: "/articles/activate-pending-trucking-authority-guide" },
      { keyword: "trucking compliance calendar with IFTA UCR and Form 2290 deadlines", to: "/articles/trucking-compliance-calendar-guide" },
      { keyword: "how to start a box truck business with your own authority", to: "/articles/how-to-start-a-box-truck-business" },
      { keyword: "request a free startup filing consultation with QP", to: "/contact" },
    ],
    externalArticles: [
      {
        title: "FMCSA Registration & Licensing Official Portal",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration",
        summary: "Official federal rules for USDOT numbers, operating authority, and biennial updates.",
      },
      {
        title: "Start a Business Guide — Official Planning Resources",
        publisher: "U.S. Small Business Administration (SBA)",
        url: "https://www.sba.gov/business-guide/10-steps-start-your-business",
        summary: "General business-formation checklist covering entity choice, EIN, licenses, and banking.",
      },
      {
        title: "FMCSA Safety Planner",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://csa.fmcsa.dot.gov/safetyplanner/",
        summary: "Free guide to federal safety regulations for new motor carriers.",
      },
      {
        title: "FMCSA Drug & Alcohol Clearinghouse",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://clearinghouse.fmcsa.dot.gov/",
        summary: "The federal database of CDL driver drug and alcohol violations.",
      },
      {
        title: "FMCSA Insurance Filing Requirements",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/insurance-filing-requirements",
        summary: "Which insurance forms (BMC-91, BMC-84, BMC-85) apply and who files them.",
      },
      {
        title: "Get an Employer Identification Number (EIN)",
        publisher: "IRS (Internal Revenue Service)",
        url: "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number",
        summary: "Free official EIN application directly from the IRS.",
      },
      {
        title: "Do I Need a USDOT Number?",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/do-i-need-usdot-number",
        summary: "FMCSA's official test for whether your vehicles and operation require USDOT registration.",
      },
      {
        title: "Unified Carrier Registration Plan",
        publisher: "UCR Plan",
        url: "https://plan.ucr.gov/",
        summary: "Official annual UCR registration and fee portal.",
      },
    ],
    relatedLessonSlugs: [
      "authority-or-lease-on",
      "what-it-really-costs-to-start",
      "your-paperwork-readiness-checklist",
    ],
    relatedArticleSlugs: [
      "how-to-get-trucking-authority",
      "trucking-company-startup-costs-breakdown",
      "own-authority-vs-lease-on-guide",
    
      "mc-number-lookup-guide",
      "how-to-check-a-freight-broker",
      "new-entrant-dot-safety-audit-checklist",
      "trucking-llc-and-ein-setup-guide",
      "hot-shot-authority-setup-guide",
    ],
    faqs: [
      {
        q: "How much does it cost to start a trucking company?",
        a: "It depends on your truck, state, and insurance profile, so there is no honest single number. Government fees include your state LLC filing, FMCSA's registration fee (currently $300 per authority type), UCR, and plates or Form 2290 where they apply. Insurance down payments and working capital for fuel are usually the largest items. See our startup costs breakdown for the full list.",
      },
      {
        q: "Do I need a CDL to start a trucking company?",
        a: "Not always. CDL requirements begin at 26,001 lbs, while USDOT and MC rules begin at 10,001 lbs for interstate commercial vehicles. Many box trucks and hot shot setups run without a CDL but still need USDOT and MC numbers when hauling regulated freight for hire.",
      },
      {
        q: "How long does it take to start a trucking company?",
        a: "Forming an LLC and getting an EIN can take days. After you submit your FMCSA application, expect a vetting window of roughly 21 days, and your authority only goes active once BOC-3 and BMC-91 insurance filings are on record.",
      },
      {
        q: "Can I start a trucking company with no experience?",
        a: "Yes, but many owner-operators lease on to an established carrier first to learn load boards, broker vetting, and cash flow before filing their own authority. Every lesson in Trucking Authority University is free and ungated.",
      },
      {
        q: "Is it cheaper to file my own authority or hire help?",
        a: "Self-filing costs $0 in processing fees but takes your time and risks mistakes that stall the application. QP publishes processing fees per service, discounted for factoring or insurance clients and mostly waived in Circle Network. Government fees are the same either way.",
      },
    ],
  },
  {
    slug: "how-to-start-a-box-truck-business",
    category: "Authority Filings",
    title: "How to Start a Box Truck Business: Authority, Insurance & Filings",
    metaTitle: "How to Start a Box Truck Business: Authority & Filings",
    metaDescription:
      "Start a box truck business: which USDOT and MC numbers you need, insurance minimums, filings you can skip, and the steps to your first load.",
    excerpt:
      "A practical launch plan for 10,001–26,000 lb box trucks and Sprinter vans: what you need, what you can skip, and how to avoid paying for filings that do not apply.",
    heroImage: "/images/home-boxtruck.jpg",
    heroAlt: "Box truck parked at a loading dock ready for a freight pickup",
    heroCaption:
      "Many box trucks stay under the weight thresholds for CDL, IRP, IFTA, and Form 2290, which keeps startup paperwork lighter than a semi.",
    publishedDate: "2026-12-10",
    updatedDate: "2026-12-10",
    readMinutes: 7,
    quickAnswer:
      "To start a box truck business hauling freight across state lines, form an LLC and get an EIN, then apply to FMCSA for a USDOT number and MC operating authority. Have a process agent file Form BOC-3 and bind commercial insurance so your insurer files Form BMC-91, then register UCR. A two-axle box truck at 26,000 lbs or less generally does not need IRP plates, IFTA, Form 2290, or a CDL.",
    keyTakeaways: [
      "A non-CDL box truck rated 10,001–26,000 lbs still needs USDOT and MC authority when it hauls regulated freight across state lines for hire.",
      "Insurance is the big gate: FMCSA's floor is $750,000, but most brokers require $1,000,000 auto liability plus $100,000 cargo.",
      "Under 26,001 lbs with two axles, you can usually skip IRP plates, IFTA, and Form 2290, so only pay for the filings that apply to your truck.",
      "Your authority is not active until the ~21-day vetting window clears with BOC-3 and BMC-91 on file.",
    ],
    diagram: {
      title: "Box Truck Launch Path",
      subtitle: "The shortest compliant route from an empty LLC to your first brokered load.",
      steps: [
        {
          badge: "Step 1",
          heading: "LLC + EIN",
          detail: "Form your entity and get a free IRS EIN so every record shows the same legal name.",
        },
        {
          badge: "Step 2",
          heading: "USDOT + MC",
          detail: "Apply with FMCSA. USDOT is free; MC carries a federal registration fee.",
        },
        {
          badge: "Step 3",
          heading: "BOC-3 + Insurance",
          detail: "Blanket process agent files BOC-3 and your insurer files BMC-91 during vetting.",
        },
        {
          badge: "Step 4",
          heading: "UCR + Safety Files",
          detail: "Register UCR, build your driver and maintenance files, then book freight when active.",
        },
      ],
    },
    sections: [
      {
        id: "do-box-trucks-need-authority",
        heading: "Does a box truck need its own authority?",
        paragraphs: [
          "If you haul general freight for brokers or shippers across state lines in a commercial vehicle of 10,001+ lbs GVWR/GCWR, federal rules require a USDOT number and MC operating authority. Weight under the CDL threshold does not change that.",
          "If you only haul your own goods, or you run purely within one state, different rules can apply. Check your state's requirements and confirm your exact situation with FMCSA before you apply.",
        ],
      },
      {
        id: "box-truck-startup-steps",
        heading: "Box truck startup steps in order",
        paragraphs: [
          "Follow the sequence below. Doing the steps out of order is the most common reason box truck applications sit pending.",
        ],
        bullets: [
          "Form a state LLC and get your free IRS EIN.",
          "Quote commercial truck insurance before you apply so a policy is ready to bind.",
          "Apply for your USDOT number and MC authority on FMCSA's registration system.",
          "Have a blanket process agent file Form BOC-3, and have your insurer file Form BMC-91.",
          "Register UCR and build your New Entrant Safety Audit files.",
          "Confirm your authority shows active before booking any for-hire interstate load.",
        ],
      },
      {
        id: "filings-box-trucks-can-skip",
        heading: "Filings a box truck can often skip",
        paragraphs: [
          "Paying for services that do not apply to your weight class is the easiest way to overspend at launch. A two-axle box truck with a gross and registered weight of 26,000 lbs or less, not pulling a trailer that pushes combined weight over that line, generally does not need IRP apportioned plates or IFTA. IRS Form 2290 applies at 55,000+ lbs, and CDL drug and alcohol consortium rules apply to CDL operations at 26,001+ lbs.",
        ],
        table: {
          caption: "Box truck filing checklist (two axles, 26,000 lbs or less)",
          headers: ["Requirement", "Applies?", "Notes"],
          rows: [
            ["USDOT number", "Yes (interstate, 10,001+ lbs)", "Free from FMCSA"],
            ["MC operating authority", "Yes (regulated freight for hire)", "FMCSA registration fee applies"],
            ["BOC-3 and BMC-91", "Yes", "Required to activate authority"],
            ["UCR", "Yes", "Annual, based on power-unit count"],
            ["IRP plates + IFTA", "Usually no", "Apply above 26,000 lbs or with 3+ axles"],
            ["IRS Form 2290", "No", "Only for 55,000+ lb trucks"],
            ["CDL + CDL drug testing consortium", "Usually no", "CDL rules begin at 26,001 lbs"],
          ],
        },
      },
      {
        id: "box-truck-insurance",
        heading: "Box truck insurance: legal minimum vs. what brokers require",
        paragraphs: [
          "FMCSA's floor for general freight in vehicles of 10,001+ lbs is $750,000 in primary liability. That gets your MC active. Most brokers and shippers, however, require $1,000,000 auto liability and $100,000 cargo coverage before they will load you, so quote to the broker standard, not just the legal minimum.",
          "Premiums vary heavily by state, driving record, truck value, and radius, which is why a quote before you apply keeps your timeline on track.",
        ],
      },
      {
        id: "finding-freight",
        heading: "Finding freight and getting paid",
        paragraphs: [
          "Once your authority is active, most box truck owners book through load boards and direct broker relationships. Vet every broker's authority and payment history before you accept a load, and have a plan for invoicing. Freight factoring or broker quick-pay can shorten the wait compared with Net-30 terms.",
        ],
      },
    ],
    shortKeywords: [
      { keyword: "Box Truck Authority Setup", to: "/box-authority" },
      { keyword: "How to Start a Trucking Company", to: "/articles/how-to-start-a-trucking-company" },
      { keyword: "USDOT vs MC Number", to: "/articles/usdot-vs-mc-number-guide" },
      { keyword: "Truck Insurance Requirements", to: "/articles/commercial-truck-insurance-requirements" },
      { keyword: "Freight Factoring Guide", to: "/articles/freight-factoring-vs-quick-pay-guide" },
      { keyword: "Startup Costs Breakdown", to: "/articles/trucking-company-startup-costs-breakdown" },
    ],
    longKeywords: [
      { keyword: "do I need an MC number for a 26000 lb non-CDL box truck", to: "/university/usdot-vs-operating-authority" },
      { keyword: "does a 26000 pound box truck need IRP plates or IFTA", to: "/articles/ifta-and-irp-plates-guide" },
      { keyword: "why is my box truck MC authority still pending", to: "/articles/activate-pending-trucking-authority-guide" },
      { keyword: "own authority vs leasing on with a box truck", to: "/articles/own-authority-vs-lease-on-guide" },
      { keyword: "request box truck authority setup help from QP", to: "/contact" },
    ],
    externalArticles: [
      {
        title: "FMCSA Registration & Licensing Official Portal",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration",
        summary: "Official federal rules for USDOT numbers, operating authority, and biennial updates.",
      },
      {
        title: "FMCSA SAFER System — Public Carrier Snapshot",
        publisher: "FMCSA SAFER",
        url: "https://safer.fmcsa.dot.gov/CompanySnapshot.aspx",
        summary: "Look up any carrier's public authority and safety record before you book or hire.",
      },
      {
        title: "Do I Need a USDOT Number?",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/do-i-need-usdot-number",
        summary: "FMCSA's official test for whether your vehicles and operation require USDOT registration.",
      },
      {
        title: "FMCSA Insurance Filing Requirements",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/insurance-filing-requirements",
        summary: "Which insurance forms (BMC-91, BMC-84, BMC-85) apply and who files them.",
      },
      {
        title: "FMCSA Process Agents",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/process-agents",
        summary: "Official explanation of blanket process agents and Form BOC-3.",
      },
      {
        title: "Get an Employer Identification Number (EIN)",
        publisher: "IRS (Internal Revenue Service)",
        url: "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number",
        summary: "Free official EIN application directly from the IRS.",
      },
      {
        title: "FMCSA Safety Planner",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://csa.fmcsa.dot.gov/safetyplanner/",
        summary: "Free guide to federal safety regulations for new motor carriers.",
      },
      {
        title: "Unified Carrier Registration Plan",
        publisher: "UCR Plan",
        url: "https://plan.ucr.gov/",
        summary: "Official annual UCR registration and fee portal.",
      },
    ],
    relatedLessonSlugs: [
      "usdot-vs-operating-authority",
      "getting-insurance-ready",
      "your-paperwork-readiness-checklist",
    ],
    relatedArticleSlugs: [
      "how-to-start-a-trucking-company",
      "usdot-vs-mc-number-guide",
      "commercial-truck-insurance-requirements",
    
      "mc-number-lookup-guide",
      "how-to-check-a-freight-broker",
      "trucking-llc-and-ein-setup-guide",
      "new-entrant-dot-safety-audit-checklist",
      "trucking-compliance-calendar-guide",
    ],
    faqs: [
      {
        q: "Do I need a CDL to start a box truck business?",
        a: "Usually not. CDL requirements begin at 26,001 lbs GVWR/GCWR, so many box trucks at 26,000 lbs or less run without one. You still need USDOT and MC authority if you haul regulated freight for hire across state lines.",
      },
      {
        q: "Do box trucks need an MC number?",
        a: "Yes, when you haul regulated freight for hire in interstate commerce, such as general freight booked through brokers. A USDOT number alone identifies your company for safety purposes but does not give you permission to haul for hire.",
      },
      {
        q: "How much insurance does a box truck need?",
        a: "FMCSA's legal minimum for general freight in vehicles of 10,001+ lbs is $750,000 in primary liability. Most brokers require $1,000,000 auto liability and $100,000 cargo coverage, so plan your quote around the broker standard.",
      },
      {
        q: "Does a box truck need IRP plates or IFTA?",
        a: "Not if it has two axles, its gross and registered weight is 26,000 lbs or less, and it is not towing a trailer that pushes combined weight over 26,000 lbs. Above those thresholds, IRP and IFTA apply for interstate travel.",
      },
      {
        q: "How long until my box truck authority is active?",
        a: "Expect FMCSA's vetting window of roughly 21 days after you apply. Your authority only goes active once BOC-3 and BMC-91 insurance filings are on record, so file them early.",
      },
    ],
  },
  {
    slug: "mc-number-lookup-guide",
    category: "Authority Filings",
    title: "MC Number Lookup: How to Check Any Carrier's Authority, Insurance & Safety Record",
    metaTitle: "MC Number Lookup: How to Check Any Carrier's Authority",
    metaDescription:
      "MC number lookup guide: search by MC or USDOT number, read authority status, insurance filings, and safety data, plus a free carrier check tool.",
    excerpt:
      "Look up any motor carrier in minutes and know exactly what ACTIVE, NOT AUTHORIZED, and a missing insurance filing really mean.",
    heroImage: "/images/lessons/usdot-vs-mc.jpg",
    heroAlt: "Laptop showing a motor carrier record beside USDOT and MC number paperwork",
    heroCaption:
      "A carrier lookup answers three questions: is the authority active, is insurance on file, and what does the safety record show?",
    publishedDate: "2026-12-10",
    updatedDate: "2026-12-10",
    readMinutes: 6,
    quickAnswer:
      "To look up an MC number, search the number on FMCSA's public SAFER Company Snapshot or Licensing & Insurance (L&I) system, or use the free carrier check on our Already Applied page. The record shows the carrier's legal name, USDOT and MC numbers, whether operating authority is ACTIVE or NOT AUTHORIZED, the BOC-3 and BMC-91 insurance filings on record, and the safety and inspection data tied to the USDOT number.",
    keyTakeaways: [
      "An MC number is the docket number for for-hire operating authority. The USDOT number is the company's safety identifier. Most lookups work with either one.",
      "ACTIVE authority with BOC-3 and insurance on file means a carrier can legally haul regulated freight for hire. NOT AUTHORIZED means it cannot yet.",
      "Brokers and shippers check this record before they load you, so look up your own number to see what they will see.",
      "If your record looks wrong, the cause is usually a missing BOC-3, a rejected BMC-91 insurance filing, or a legal-name mismatch.",
    ],
    diagram: {
      title: "What a Carrier Lookup Tells You",
      subtitle: "Read the record in this order.",
      steps: [
        {
          badge: "Step 1",
          heading: "Identity",
          detail: "Legal name, USDOT number, MC number, and address should match the carrier's insurance and paperwork.",
        },
        {
          badge: "Step 2",
          heading: "Authority Status",
          detail: "ACTIVE means authority is granted. NOT AUTHORIZED means something is still pending or missing.",
        },
        {
          badge: "Step 3",
          heading: "Filings",
          detail: "BOC-3 process agent and BMC-91 insurance must be on record before authority activates.",
        },
        {
          badge: "Step 4",
          heading: "Safety Data",
          detail: "Inspections, crashes, and out-of-service data attach to the USDOT number.",
        },
      ],
    },
    sections: [
      {
        id: "how-to-look-up-an-mc-number",
        heading: "How to look up an MC number",
        paragraphs: [
          "FMCSA publishes carrier records for free. The SAFER Company Snapshot lets you search by USDOT number, MC number, or company name, and the Licensing & Insurance system shows operating authority and insurance filings for a docket number.",
          "You can also use the free carrier check on our Already Applied page, which is built for new carriers who have submitted an application and want to confirm what FMCSA currently shows.",
        ],
        callout: {
          title: "Check your own record first",
          body: "Brokers see what FMCSA shows, not what you meant to file. Look up your own MC and USDOT numbers before you start booking loads.",
        },
      },
      {
        id: "reading-the-result",
        heading: "What each field means",
        paragraphs: ["Use this table to translate the most common results."],
        table: {
          caption: "Common carrier lookup results",
          headers: ["What you see", "What it means", "What to do"],
          rows: [
            ["Authority: ACTIVE", "Operating authority is granted", "You can book regulated for-hire freight"],
            ["Authority: NOT AUTHORIZED", "Application pending, or a filing is missing", "Check BOC-3, BMC-91, and the ~21-day vetting window"],
            ["Insurance: Required $750,000 / On file $0", "Insurer has not filed BMC-91 yet", "Ask your insurer to e-file BMC-91 with your exact legal name"],
            ["No BOC-3 on file", "No process agent filing recorded", "Have a blanket process agent file BOC-3 electronically"],
            ["Name differs from insurance policy", "Legal-name mismatch can reject filings", "Align the name on FMCSA, insurance, and your LLC"],
          ],
        },
      },
      {
        id: "usdot-vs-mc-in-lookups",
        heading: "USDOT number vs. MC number in a lookup",
        paragraphs: [
          "The USDOT number identifies the company for safety inspections, crash data, and fleet records. The MC number is the docket for operating authority. If you only have one, search with it: the record links to the other.",
          "A carrier with a USDOT number but no active MC number can still show safety data while having no authority to haul regulated freight for hire.",
        ],
      },
      {
        id: "why-lookups-matter",
        heading: "Why lookups matter before you haul",
        paragraphs: [
          "For carriers, an active record is what lets brokers load you. For brokers and shippers, a lookup is basic vetting before releasing freight. Owner-operators should also look up brokers before they accept loads. See our guide on checking a freight broker.",
        ],
      },
    ],
    shortKeywords: [
      { keyword: "Free Carrier Lookup Tool", to: "/already-applied" },
      { keyword: "USDOT vs MC Number", to: "/articles/usdot-vs-mc-number-guide" },
      { keyword: "MC Authority Still Pending", to: "/articles/activate-pending-trucking-authority-guide" },
      { keyword: "BOC-3 Filing", to: "/articles/boc-3-process-agent-filing-guide" },
      { keyword: "Check a Freight Broker", to: "/articles/how-to-check-a-freight-broker" },
    ],
    longKeywords: [
      { keyword: "why does my MC number show not authorized", to: "/articles/activate-pending-trucking-authority-guide" },
      { keyword: "do I need an MC number or just a USDOT number", to: "/university/usdot-vs-operating-authority" },
      { keyword: "how to start a trucking company with your own MC number", to: "/articles/how-to-start-a-trucking-company" },
      { keyword: "commercial truck insurance requirements and BMC-91 filing", to: "/articles/commercial-truck-insurance-requirements" },
    ],
    externalArticles: [
      {
        title: "FMCSA SAFER System — Public Carrier Snapshot",
        publisher: "FMCSA SAFER",
        url: "https://safer.fmcsa.dot.gov/CompanySnapshot.aspx",
        summary: "Search any carrier by USDOT number, MC number, or name.",
      },
      {
        title: "FMCSA Registration & Licensing Official Portal",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration",
        summary: "Official rules for USDOT numbers, operating authority, and filings.",
      },
      {
        title: "FMCSA Licensing & Insurance (L&I) Public Search",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://li-public.fmcsa.dot.gov/",
        summary: "Look up operating authority, BOC-3, and insurance filings by MC or USDOT number.",
      },
      {
        title: "Types of Operating Authority",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/types-operating-authority",
        summary: "Official overview of motor carrier, broker, and freight forwarder authority types.",
      },
      {
        title: "Updating Your FMCSA Registration",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/updating-your-registration",
        summary: "How to file the biennial MCS-150 update and keep your registration current.",
      },
      {
        title: "Do I Need a USDOT Number?",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/do-i-need-usdot-number",
        summary: "FMCSA's official test for whether your vehicles and operation require USDOT registration.",
      },
    ],
    relatedLessonSlugs: ["usdot-vs-operating-authority", "boc-3-explained", "broker-review-protecting-your-load"],
    relatedArticleSlugs: [
      "usdot-vs-mc-number-guide",
      "activate-pending-trucking-authority-guide",
      "how-to-check-a-freight-broker",
    
      "how-to-start-a-trucking-company",
      "boc-3-process-agent-filing-guide",
      "commercial-truck-insurance-requirements",
    ],
    faqs: [
      {
        q: "How do I look up an MC number for free?",
        a: "Search the MC number on FMCSA's public SAFER Company Snapshot or Licensing & Insurance system, or use the free carrier check on our Already Applied page. Both are free and need no account.",
      },
      {
        q: "What does NOT AUTHORIZED mean in an MC lookup?",
        a: "It means the carrier does not currently hold active operating authority. For new applicants it usually means the vetting window is still running, or a BOC-3 or BMC-91 insurance filing has not been recorded yet.",
      },
      {
        q: "Can I look up a carrier with only a USDOT number?",
        a: "Yes. The USDOT number identifies the company, and its record links to the MC number if one exists.",
      },
      {
        q: "Why does my insurance show as not on file?",
        a: "Your insurer must e-file Form BMC-91 or BMC-91X with FMCSA under your exact legal name and docket. A certificate of insurance alone does not update the FMCSA record.",
      },
    ],
  },
  {
    slug: "how-to-check-a-freight-broker",
    category: "Insurance & Cash Flow",
    title: "How to Check a Freight Broker: Authority, Bond, Credit & Double-Brokering Red Flags",
    metaTitle: "How to Check a Freight Broker: Credit, Bond & Authority",
    metaDescription:
      "Check a freight broker before you haul: verify FMCSA authority, the $75,000 bond, payment history and credit, and spot double-brokering red flags.",
    excerpt:
      "A five-minute vetting routine that protects you from unpaid loads, fake brokers, and double-brokering scams.",
    heroImage: "/images/lessons/broker-review.jpg",
    heroAlt: "Owner-operator reviewing a freight broker's authority and credit information on a laptop",
    heroCaption:
      "Most unpaid-load problems are visible in the broker's authority record, bond status, and payment history before you ever accept the load.",
    publishedDate: "2026-12-10",
    updatedDate: "2026-12-10",
    readMinutes: 7,
    quickAnswer:
      "Before you accept a load, (1) confirm the broker holds active FMCSA broker authority, (2) confirm a $75,000 surety bond or trust fund filing is on record, (3) check the broker's commercial credit and days-to-pay with a credit reporting service or factoring partner, (4) read the rate confirmation and make sure the company on it matches the company that called you, and (5) never move a load to another carrier unless your contract allows it.",
    keyTakeaways: [
      "A broker must hold active FMCSA broker authority and a financial security filing, currently $75,000, before it can arrange freight.",
      "Credit and payment history tell you how likely you are to be paid. Authority only tells you the broker is legal.",
      "Double brokering means a carrier re-brokers a load without the shipper's or broker's permission. It is a common cause of unpaid loads.",
      "Factoring companies often vet brokers for you, which is one reason many new carriers factor their first loads.",
    ],
    diagram: {
      title: "Five-Minute Broker Check",
      subtitle: "Run these checks before you accept any load.",
      steps: [
        {
          badge: "Check 1",
          heading: "Authority",
          detail: "Search the broker's MC number and confirm active broker authority and matching legal name.",
        },
        {
          badge: "Check 2",
          heading: "Bond",
          detail: "Confirm a $75,000 surety bond or trust fund filing is on record and not cancelled.",
        },
        {
          badge: "Check 3",
          heading: "Credit & Pay",
          detail: "Check commercial credit and average days to pay before you commit your truck.",
        },
        {
          badge: "Check 4",
          heading: "Paperwork",
          detail: "Match the company on the rate confirmation to the company that contacted you.",
        },
      ],
    },
    sections: [
      {
        id: "verify-broker-authority",
        heading: "Step 1: Verify the broker's authority",
        paragraphs: [
          "Look up the broker's MC number in FMCSA's Licensing & Insurance system. You are looking for active broker authority, a legal name that matches the rate confirmation, and a physical address that makes sense. Be cautious of recently created records, mismatched names, or a broker who will not give you an MC number.",
          "A free lookup takes under a minute. Our MC number lookup guide explains how to read the result.",
        ],
      },
      {
        id: "check-the-surety-bond",
        heading: "Step 2: Check the $75,000 bond",
        paragraphs: [
          "FMCSA requires property brokers to maintain $75,000 in financial security, either as a surety bond or a trust fund. The filing is what you would claim against if a broker fails to pay, so a cancelled or missing filing is a serious red flag.",
          "Bond claims have their own procedures and deadlines, so read the broker's bond information and ask your factoring partner or an attorney before filing one.",
        ],
      },
      {
        id: "broker-credit-and-payment-history",
        heading: "Step 3: Check credit and payment history",
        paragraphs: [
          "Legal authority does not guarantee payment. Check the broker's commercial credit rating and average days to pay through a credit reporting service, your factoring company, or a trusted carrier community. Slow-paying or unrated brokers are a cash-flow risk even when everything else checks out.",
        ],
        bullets: [
          "Ask how long the broker has been in business and what its typical payment terms are.",
          "Confirm quick-pay options and fees in writing before you accept the load.",
          "If you factor, ask your factor whether the broker is approved before you haul.",
        ],
      },
      {
        id: "spot-double-brokering",
        heading: "Spot double-brokering red flags",
        paragraphs: [
          "Double brokering happens when a party that does not have permission re-brokers a load to another carrier, often leaving the real carrier unpaid. Warning signs include a rate far above market, a company name on the rate confirmation that differs from the caller, pressure to skip paperwork, and a refusal to confirm the original shipper.",
          "If you believe you have been the victim of double brokering or fraud, document everything, contact your insurer and factoring partner, and consider filing a complaint with FMCSA's National Consumer Complaint Database.",
        ],
        table: {
          caption: "Red flags vs. what to do",
          headers: ["Red flag", "Why it matters", "What to do"],
          rows: [
            ["Rate far above market", "Often a sign of a fake or re-brokered load", "Verify the shipper and broker directly"],
            ["Name on rate con differs from caller", "Possible identity spoofing", "Call the broker at the number listed on FMCSA"],
            ["Refuses to share MC number", "Authority cannot be verified", "Do not accept the load"],
            ["Pressure to skip paperwork", "Removes your payment protection", "Require a signed rate confirmation"],
          ],
        },
      },
    ],
    shortKeywords: [
      { keyword: "MC Number Lookup Guide", to: "/articles/mc-number-lookup-guide" },
      { keyword: "Broker Review Lesson", to: "/university/broker-review-protecting-your-load" },
      { keyword: "Freight Factoring Guide", to: "/articles/freight-factoring-vs-quick-pay-guide" },
      { keyword: "SCAC & Broker Packet", to: "/articles/scac-code-and-broker-packet-guide" },
      { keyword: "How to Start a Trucking Company", to: "/articles/how-to-start-a-trucking-company" },
    ],
    longKeywords: [
      { keyword: "how to avoid double brokering scams as a new carrier", to: "/university/broker-review-protecting-your-load" },
      { keyword: "freight factoring versus broker quick pay for new authority", to: "/articles/freight-factoring-vs-quick-pay-guide" },
      { keyword: "how to build a broker carrier packet", to: "/articles/scac-code-and-broker-packet-guide" },
      { keyword: "how to look up a carrier or broker MC number", to: "/articles/mc-number-lookup-guide" },
    ],
    externalArticles: [
      {
        title: "FMCSA SAFER System — Public Carrier Snapshot",
        publisher: "FMCSA SAFER",
        url: "https://safer.fmcsa.dot.gov/CompanySnapshot.aspx",
        summary: "Verify any broker's or carrier's public registration record.",
      },
      {
        title: "FMCSA Registration & Licensing Official Portal",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration",
        summary: "Official rules for broker and carrier registration and financial responsibility.",
      },
      {
        title: "FMCSA Licensing & Insurance (L&I) Public Search",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://li-public.fmcsa.dot.gov/",
        summary: "Look up operating authority, BOC-3, and insurance filings by MC or USDOT number.",
      },
      {
        title: "FMCSA Registration Fraud Alerts",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/fraud-alerts",
        summary: "Official warnings about registration scams, fake brokers, and impersonation of FMCSA.",
      },
      {
        title: "National Consumer Complaint Database",
        publisher: "FMCSA National Consumer Complaint Database",
        url: "https://nccdb.fmcsa.dot.gov/",
        summary: "File or review complaints about carriers and brokers, including household goods and freight disputes.",
      },
      {
        title: "49 CFR Part 371: Brokers of Property",
        publisher: "eCFR (Electronic Code of Federal Regulations)",
        url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-371",
        summary: "Federal regulation defining brokers and their record and rate-confirmation duties.",
      },
      {
        title: "49 CFR Part 387: Minimum Levels of Financial Responsibility",
        publisher: "eCFR (Electronic Code of Federal Regulations)",
        url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-387",
        summary: "The legal minimum liability, cargo, and broker financial security requirements.",
      },
      {
        title: "FMCSA Insurance Filing Requirements",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/insurance-filing-requirements",
        summary: "Which insurance forms (BMC-91, BMC-84, BMC-85) apply and who files them.",
      },
    ],
    relatedLessonSlugs: ["broker-review-protecting-your-load", "getting-set-up-to-get-paid"],
    relatedArticleSlugs: [
      "mc-number-lookup-guide",
      "freight-factoring-vs-quick-pay-guide",
      "scac-code-and-broker-packet-guide",
    
      "boc-3-process-agent-filing-guide",
      "how-to-start-a-trucking-company",
    ],
    faqs: [
      {
        q: "How do I check if a freight broker is legitimate?",
        a: "Look up the broker's MC number in FMCSA's Licensing & Insurance system, confirm active broker authority and a financial security filing, check commercial credit and payment history, and make sure the company on the rate confirmation matches the company that contacted you.",
      },
      {
        q: "How much bond does a freight broker need?",
        a: "FMCSA requires property brokers to maintain $75,000 in financial security, through a surety bond or trust fund filing.",
      },
      {
        q: "What is double brokering?",
        a: "Double brokering is when a party re-brokers a load to another carrier without permission from the shipper or original broker. It often leaves the carrier that hauled the load unpaid.",
      },
      {
        q: "Where can I report double brokering or broker fraud?",
        a: "Document everything, notify your insurer and factoring partner, and consider filing a complaint with FMCSA's National Consumer Complaint Database. Consult an attorney for payment disputes.",
      },
    ],
  },
];
