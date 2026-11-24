import type { RichLesson } from "./types";

export const LESSONS_PART_2: RichLesson[] = [
  {
    slug: "getting-set-up-to-get-paid",
    number: "3.1",
    categoryId: "first-load",
    categoryTitle: "First Load",
    title: "Getting set up to get paid",
    metaTitle: "Getting Set Up to Get Paid on Your First Freight Loads",
    metaDescription:
      "How new motor carriers get paid fast: complete carrier setup packet checklist, invoicing, broker net-30 vs quick-pay vs freight factoring, and fuel card setup.",
    summary:
      "The payment side of your first loads: invoicing, quick-pay vs. factoring, and the documents brokers will ask for before they book you.",
    heroImage: "/images/lessons/getting-paid.jpg",
    heroAlt:
      "Owner-operator inside modern semi-truck cab reviewing freight invoice payment and rate confirmation on laptop",
    heroCaption:
      "Having a clean PDF carrier packet and clear settlement strategy turns delivered loads into working cash without delays.",
    secondaryImage: "/images/lessons/broker-review.jpg",
    secondaryAlt:
      "Dispatch desk monitors showing freight rate confirmation, invoice audit, and broker verification",
    secondaryCaption:
      "Every missing signature on a Bill of Lading or lumper receipt can hold up broker settlement for weeks.",
    publishedDate: "2026-09-24",
    updatedDate: "2026-10-20",
    readMinutes: 7,
    quickAnswer:
      "Before booking or getting paid on your first freight load, assemble a clean digital Carrier Packet (signed Form W-9, FMCSA Operating Authority Grant Letter, Certificate of Insurance listing your insurer contact so brokers can request a certificate holder copy, and voided business check/ACH form) and choose one of three cash-flow methods: waiting 30–45 days on standard broker terms, taking broker Quick-Pay fees per broker, or using a single freight factoring partner for fast funding and centralized back-office billing.",
    keyTakeaways: [
      "Diesel pumps collect immediately while standard freight brokers pay Net-30 to Net-45 after receiving your clean Bill of Lading—bridging that gap keeps your truck moving.",
      "Have a single combined PDF Carrier Packet ready on your phone and laptop so you can complete broker onboarding in five minutes before another truck takes the load.",
      "Scan every page of signed Proof of Delivery (POD), lumper receipts, detention notes, and rate confirmations in sharp high-contrast PDF format before leaving the receiver's lot.",
      "Factoring with QP also unlocks the 50% discounted processing-fee tier on compliance services—and pairing QP factoring with a preferred insurance vendor unlocks the Circle Network.",
    ],
    diagram: {
      title: "From Booked Load to Cash in Your Bank Account",
      subtitle:
        "Follow this exact four-step discipline on every single load so zero invoices sit in dispute.",
      steps: [
        {
          badge: "Step 01",
          heading: "Instant Carrier Packet & Rate Con",
          detail:
            "Send W-9, MC Grant Letter, and insurance agent info; verify rate confirmation matches broker MC, rate, detention, and accessorials.",
        },
        {
          badge: "Step 02",
          heading: "Clean Pickup & Signed BOL",
          detail:
            "Inspect seal/piece count, note any shipper delay times in/out on the Bill of Lading, and confirm receiver appointment.",
        },
        {
          badge: "Step 03",
          heading: "Crisp POD Scan Before Pulling Out",
          detail:
            "Ensure receiver signs, prints name, dates, and notes clean delivery on every BOL page—scan flat PDFs right inside the cab.",
        },
        {
          badge: "Step 04",
          heading: "Submit Invoice or Factoring Batch",
          detail:
            "Upload Rate Confirmation + signed POD + approved lumper/scale receipts together for same/next-day factoring or direct billing.",
        },
      ],
    },
    sections: [
      {
        id: "carrier-packet-documents",
        heading: "What documents do freight brokers ask for before releasing a rate confirmation?",
        paragraphs: [
          "Good loads disappear from load boards in minutes. If you tell a broker 'hang on, let me hunt through my email for my W-9 and call my wife for my MC letter,' that load goes to the next caller on hold.",
          "Prepare a clean folder on your phone and computer containing: (1) completed and signed Form W-9 matching your LLC and EIN, (2) official FMCSA Operating Authority Certificate / Grant Letter, (3) sample Certificate of Insurance plus your agent's fast-turnaround certificate email so the broker can be added as Certificate Holder in minutes, (4) Notice of Assignment or direct ACH deposit authorization, and (5) your SCAC code letter if hauling port, rail, automotive, or cross-border freight.",
        ],
        table: {
          caption: "Comparing How Owner-Operators Get Paid: Net Terms vs. Quick-Pay vs. Factoring",
          headers: ["Payment Method", "Typical Funding Speed", "Admin Workload", "Added Back-Office Benefits"],
          rows: [
            [
              "Standard Broker Net-30 / Net-45",
              "30 to 45+ days after clean paperwork",
              "You invoice & chase collections with every broker separately",
              "Zero discount fee, requires largest cash reserve for fuel",
            ],
            [
              "Individual Broker Quick-Pay",
              "1 to 7 business days (varies per broker)",
              "Separate portal, fee %, and ACH setup at every single broker",
              "No unified credit portal or fuel card bundle",
            ],
            [
              "Freight Factoring Partner",
              "Fast funding upon verified POD & rate confirmation",
              "One unified upload workflow across approved brokers",
              "Broker credit checks, fuel discount network, & QP tier discounts",
            ],
          ],
        },
      },
      {
        id: "paperwork-mistakes-delaying-pay",
        heading: "The three paperwork mistakes that freeze your check",
        paragraphs: [
          "First: blurry dashboard photos with shadows, thumbs in the corner, or cut-off signatures instead of flat document scans. Use a free mobile document scanner app so every Bill of Lading looks crisp and legible.",
          "Second: forgetting written broker approval before paying a warehouse lumper fee, or losing the original printed lumper receipt. Third: factoring some invoices while letting a broker accidentally mail a check to the wrong address without consistent Notice of Assignment alignment.",
        ],
      },
    ],
    shortKeywords: [
      { keyword: "Freight Factoring Guide", to: "/articles/freight-factoring-vs-quick-pay-guide" },
      { keyword: "Carrier Setup Packet", to: "/articles/scac-code-and-broker-packet-guide" },
      { keyword: "SCAC Code Registration", to: "/articles/scac-code-and-broker-packet-guide" },
      { keyword: "Circle Network Fuel Perks", to: "/circle-network" },
      { keyword: "Trucking Business Bank & EIN", to: "/articles/trucking-llc-and-ein-setup-guide" },
      { keyword: "Startup Fuel Reserves", to: "/articles/trucking-company-startup-costs-breakdown" },
      { keyword: "Commercial COI Rules", to: "/articles/commercial-truck-insurance-requirements" },
    ],
    longKeywords: [
      {
        keyword: "freight factoring vs broker quick pay for new owner-operators",
        to: "/articles/freight-factoring-vs-quick-pay-guide",
      },
      {
        keyword: "what documents are in a trucking carrier packet for brokers",
        to: "/articles/scac-code-and-broker-packet-guide",
      },
      {
        keyword: "recourse vs non-recourse freight factoring explained",
        to: "/articles/freight-factoring-vs-quick-pay-guide",
      },
      {
        keyword: "when do truckers need a Standard Carrier Alpha Code SCAC",
        to: "/articles/scac-code-and-broker-packet-guide",
      },
      {
        keyword: "IRS official Form W-9 download and instructions",
        to: "https://www.irs.gov/forms-pubs/about-form-w-9",
        external: true,
      },
      {
        keyword: "NMFTA official Standard Carrier Alpha Code SCAC overview",
        to: "https://scac.nmfta.org/",
        external: true,
      },
    ],
    externalArticles: [
      {
        title: "About Form W-9 — Request for Taxpayer Identification Number",
        publisher: "Internal Revenue Service (IRS.gov)",
        url: "https://www.irs.gov/forms-pubs/about-form-w-9",
        summary:
          "Download the current official IRS Form W-9 required in every freight broker carrier setup packet.",
      },
      {
        title: "Standard Carrier Alpha Code (SCAC) Official Guide",
        publisher: "National Motor Freight Traffic Association (NMFTA)",
        url: "https://scac.nmfta.org/",
        summary:
          "Industry standard four-letter carrier identification code required for US customs ACE/ACI manifests, ports, rail, and government freight.",
      },
      {
        title: "FMCSA Property Broker Surety Bond ($75,000 BMC-84 / BMC-85) Overview",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/insurance-filing-requirements",
        summary:
          "Understand the $75,000 federal broker surety bond/trust requirement that protects motor carriers hauling brokered loads.",
      },
    ],
    relatedArticleSlugs: [
      "freight-factoring-vs-quick-pay-guide",
      "scac-code-and-broker-packet-guide",
      "trucking-llc-and-ein-setup-guide",
    ],
    faqs: [
      {
        q: "How long does it normally take to get paid by a freight broker without quick-pay or factoring?",
        a: "Standard freight brokerage payment terms are typically Net-30 days (and occasionally 35–45 days) counted from the date the broker receives your complete invoice, rate confirmation, and signed Proof of Delivery—not the pickup date.",
      },
      {
        q: "What is the difference between recourse and non-recourse freight factoring?",
        a: "Under non-recourse factoring, the factoring company absorbs credit loss only for covered broker insolvency/bankruptcy events defined in the contract, whereas under recourse factoring the carrier buys back unpaid invoices after a set aging period (often 60–90 days) regardless of reason. Always read fee schedules, reserve rules, and contract terms carefully.",
      },
      {
        q: "Do I need a SCAC code to haul general load board freight?",
        a: "Not for every general domestic broker load, though a SCAC code is required for ocean ports, rail intermodal ramps, US/Canada/Mexico border crossings, military/government shipments, and many large automotive or retail shippers. QP processes SCAC registrations for $199 Standard, $99 Factoring/Insurance, or Free under Circle Network (government/NMFTA fees separate).",
      },
      {
        q: "Why won't brokers accept a generic sample Certificate of Insurance alone?",
        a: "Most freight brokers require your insurance agent or insurer portal to issue a Certificate of Insurance listing that specific brokerage's name and address as Certificate Holder so they receive direct notice if your policy cancels.",
      },
      {
        q: "What should I verify on a Rate Confirmation before signing it?",
        a: "Verify the broker's legal name and MC number, pickup/delivery addresses and appointment windows, exact all-in dollar rate, weight and equipment type, detention rate after 2 hours, TONU (Truck Order Not Used) terms, and any driver assist or tarp requirements.",
      },
      {
        q: "Does QP factoring help reduce my compliance paperwork costs too?",
        a: "Yes. Becoming a QP factoring client automatically qualifies you for the 50% discounted tier on QP's published compliance processing-fee schedule plus access to the Nation's Largest Fuel Discount Network, and adding a preferred insurance vendor qualifies you for Circle Network waivers.",
      },
    ],
  },
  {
    slug: "broker-review-protecting-your-load",
    number: "3.2",
    categoryId: "first-load",
    categoryTitle: "First Load",
    title: "Broker review: protecting your load",
    metaTitle: "How to Check a Freight Broker & Spot Double Brokering Scams",
    metaDescription:
      "Protect every load you haul: verify freight broker MC authority, BMC-84 $75k surety bond, credit days-to-pay, email domains, and double-brokering red flags.",
    summary:
      "How to check a broker before you haul — authority, credit days and the red flags that suggest a load isn't worth the risk.",
    heroImage: "/images/lessons/broker-review.jpg",
    heroAlt:
      "Dispatch desk with dual monitors checking freight broker MC authority, bond status, and credit score",
    heroCaption:
      "Spending three minutes verifying a broker's active MC authority, bond, and verified phone number saves thousands in unpaid miles.",
    secondaryImage: "/images/lessons/getting-paid.jpg",
    secondaryAlt:
      "Owner-operator reviewing verified rate confirmation inside semi-truck cab",
    secondaryCaption:
      "Always match the shipper Bill of Lading instructions against the rate confirmation before closing your trailer doors.",
    publishedDate: "2026-09-24",
    updatedDate: "2026-10-20",
    readMinutes: 7,
    quickAnswer:
      "Before hauling for any unfamiliar freight broker, run a 4-point check: (1) confirm active Broker of Property authority and an active $75,000 BMC-84 surety bond or BMC-85 trust fund on FMCSA's Licensing & Insurance portal, (2) check credit score and average days-to-pay through your factoring portal or credit bureau, (3) verify the caller's email domain and phone number against FMCSA SAFER census records to stop identity-theft double brokering, and (4) read the Bill of Lading at pickup to confirm the real broker matches your rate confirmation.",
    keyTakeaways: [
      "High per-mile rates offered with zero negotiation from a free Gmail/Yahoo address or newly spoofed domain are the classic signature of double-brokering fraud.",
      "Every legitimate interstate property broker must maintain an active $75,000 surety bond (BMC-84) or trust fund agreement (BMC-85) on file with FMCSA.",
      "Even when a broker is 100% legitimate, slow days-to-pay (45–65+ days) or declining credit can starve a new carrier—always run a factoring credit check before signing.",
      "At the shipper dock, inspect the printed Bill of Lading: if another carrier or unfamiliar brokerage name appears as carrier of record, stop and call before moving the freight.",
    ],
    diagram: {
      title: "The 3-Minute Pre-Dispatch Broker Verification Routine",
      subtitle:
        "Run these four checks every single time before sending your driver info or signing a rate con.",
      steps: [
        {
          badge: "Check 01",
          heading: "FMCSA Broker Authority & Bond",
          detail:
            "Confirm ACTIVE Broker authority (not Carrier-only authority) and active $75,000 BMC-84/85 bond with zero pending revocation.",
        },
        {
          badge: "Check 02",
          heading: "Credit Score & Days-to-Pay",
          detail:
            "Run the broker's MC number inside your factoring portal to confirm instant credit approval and historical payment speed.",
        },
        {
          badge: "Check 03",
          heading: "SAFER Phone & Domain Match",
          detail:
            "Compare the rep's email domain and callback phone against the broker's official FMCSA SAFER record—call the main switchboard if unsure.",
        },
        {
          badge: "Check 04",
          heading: "Pickup Dock BOL Cross-Check",
          detail:
            "Verify the shipper's Bill of Lading doesn't list a totally different carrier name or warn against re-brokering.",
        },
      ],
    },
    sections: [
      {
        id: "spotting-double-brokering",
        heading: "How do identity-theft and double-brokering scams work in practice?",
        paragraphs: [
          "Modern cargo fraud rarely looks amateurish at first glance. Fraudsters hijack or spoof the MC identity of a real, high-credit freight brokerage—registering a lookalike domain with an extra hyphen or 'logistics-dispatch' suffix—post real shippers' freight at $1.00/mile above market rate, and instruct unsuspecting carriers to send PODs directly to the scammer while the scammer collects quick-pay from the real broker and disappears.",
          "Three habits shut that scam down cold: First, always check the phone number listed on FMCSA SAFER for that MC number and call that verified number directly if anything feels rushed. Second, run every broker MC through your factoring credit portal. Third, never accept instructions telling your driver to 'claim you work for XYZ Trucking at the guard shack.'",
        ],
        table: {
          caption: "Green Flags vs. Red Flags When Booking Load Board Freight",
          headers: ["Verification Signal", "Healthy Broker Sign", "Walk-Away Red Flag"],
          rows: [
            [
              "FMCSA Authority Type",
              "Active Broker authority + active $75k BMC-84/85 bond",
              "Motor Carrier MC only with no Broker authority or pending bond cancellation",
            ],
            [
              "Email & Phone Identity",
              "Corporate domain & main line matching SAFER / established brokerage",
              "Free webmail or newly registered lookalike domain; refuses main-line verification",
            ],
            [
              " Dispatch Instructions",
              "Your own company name & truck number shown cleanly on pickup",
              "'Tell the shipper you're driving for [Another Carrier Name]' — instant red flag",
            ],
            [
              "Rate & Payment Promise",
              "Market-consistent rate with standard rate confirmation terms",
              "Way above market rate + offers instant Zelle/Venmo quick-pay upon delivery",
            ],
          ],
        },
      },
      {
        id: "what-to-do-if-nonpayment",
        heading: "What protects you if a legitimate broker goes out of business?",
        paragraphs: [
          "Keep clean documentation on every load: signed Rate Confirmation, original signed Bill of Lading, all text/email threads, and timestamped delivery photos. When an interstate broker defaults on lawful freight charges, carriers can file a claim directly against the broker's $75,000 BMC-84 surety company or BMC-85 trustee listed on FMCSA's Licensing & Insurance portal—and checking broker credit ahead of time keeps you hauling for financially healthy accounts in the first place.",
        ],
      },
    ],
    shortKeywords: [
      { keyword: "Broker Credit Check", to: "/articles/freight-factoring-vs-quick-pay-guide" },
      { keyword: "Double Brokering Prevention", to: "/articles/scac-code-and-broker-packet-guide" },
      { keyword: "FMCSA SAFER Lookup", to: "/already-applied" },
      { keyword: "BMC-84 Broker Bond", to: "/articles/scac-code-and-broker-packet-guide" },
      { keyword: "Freight Factoring", to: "/articles/freight-factoring-vs-quick-pay-guide" },
      { keyword: "USDOT vs Broker MC", to: "/articles/usdot-vs-mc-number-guide" },
      { keyword: "Carrier Setup Packet", to: "/articles/scac-code-and-broker-packet-guide" },
    ],
    longKeywords: [
      {
        keyword: "how to spot double brokering scams on load boards",
        to: "/articles/scac-code-and-broker-packet-guide",
      },
      {
        keyword: "how to check freight broker credit score and days to pay",
        to: "/articles/freight-factoring-vs-quick-pay-guide",
      },
      {
        keyword: "how to file on a freight broker BMC-84 surety bond",
        to: "/articles/scac-code-and-broker-packet-guide",
      },
      {
        keyword: "verify USDOT and MC numbers live with FMCSA data",
        to: "/already-applied",
      },
      {
        keyword: "FMCSA National Consumer Complaint Database NCCDB fraud reporting",
        to: "https://nccdb.fmcsa.dot.gov/",
        external: true,
      },
      {
        keyword: "49 CFR Part 371 freight broker regulations and record rules",
        to: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-371",
        external: true,
      },
    ],
    externalArticles: [
      {
        title: "FMCSA National Consumer Complaint Database (Report Double Brokering)",
        publisher: "FMCSA NCCDB",
        url: "https://nccdb.fmcsa.dot.gov/",
        summary:
          "Official federal portal where motor carriers report unauthorized brokering, coercive practices, and identity fraud.",
      },
      {
        title: "49 CFR Part 371 — Brokers of Property Regulations",
        publisher: "Electronic Code of Federal Regulations (eCFR)",
        url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-371",
        summary:
          "Federal rules governing property brokers, transaction records, and carrier right to inspect brokerage records.",
      },
      {
        title: "FMCSA SAFER Company Snapshot — Verify Official Phone & Address",
        publisher: "FMCSA SAFER",
        url: "https://safer.fmcsa.dot.gov/CompanySnapshot.aspx",
        summary:
          "Cross-reference any broker or carrier's registered telephone number and physical street address directly against federal census records.",
      },
    ],
    relatedArticleSlugs: [
      "scac-code-and-broker-packet-guide",
      "freight-factoring-vs-quick-pay-guide",
      "usdot-vs-mc-number-guide",
    ],
    faqs: [
      {
        q: "Can a company with only Motor Carrier (MC) authority legally broker my load?",
        a: "No! Under federal law, a motor carrier cannot broker freight to another motor carrier unless it holds separate, active FMCSA Broker of Property authority backed by its own $75,000 surety bond or trust fund. Always verify Broker authority—not just Carrier authority.",
      },
      {
        q: "What should I do if a dispatcher tells me to check in at the shipper under a different trucking company's name?",
        a: "Stop immediately before loading. Asking a driver to impersonate another motor carrier at pickup is the textbook sign of unauthorized double brokering or stolen load fraud—and if the scammer vanishes, collecting payment becomes vastly harder.",
      },
      {
        q: "How does using a freight factoring company help protect against bad brokers?",
        a: "Factoring companies maintain real-time credit databases showing live payment behavior across thousands of freight brokers. Checking a broker's MC inside your factoring portal takes seconds and warns you before you haul if a broker's credit has been cut off or slowed sharply.",
      },
      {
        q: "What is a BMC-84 surety bond vs. a BMC-85 trust fund?",
        a: "Both satisfy FMCSA's mandatory $75,000 financial security requirement for interstate freight brokers and freight forwarders: a BMC-84 is backed by a licensed surety insurance company, while a BMC-85 is held in a trust fund with a financial institution.",
      },
      {
        q: "What if a broker has apending insurance/bond cancellation notice on FMCSA L&I?",
        a: "Treat a pending BMC-84/85 bond cancellation seriously. Unless the broker provides verified proof of replacement bond coverage and passes credit approval, avoid booking loads whose payment date would fall near or after the cancellation effective date.",
      },
      {
        q: "How can I check an MC number right now for free?",
        a: "Use our free Readiness Check tool on the Already Applied page or search FMCSA's SAFER and Licensing & Insurance public portals directly.",
      },
    ],
  },
  {
    slug: "build-your-compliance-calendar",
    number: "4.1",
    categoryId: "running-your-company",
    categoryTitle: "Running Your Company",
    title: "Build your compliance calendar",
    metaTitle: "Annual Trucking Compliance Calendar: IFTA, UCR & 2290",
    metaDescription:
      "Never miss a carrier deadline: track quarterly IFTA fuel tax, IRS Form 2290, UCR, MCS-150, Clearinghouse, and IRP renewals.",
    summary:
      "UCR, MCS-150, IFTA, Form 2290, renewals — the deadlines that repeat every year, and a simple calendar that keeps them from sneaking up on you.",
    heroImage: "/images/lessons/compliance-calendar.jpg",
    heroAlt:
      "Annual calendar marked with quarterly trucking compliance deadlines next to commercial driver inspection book and truck keys",
    heroCaption:
      "Putting every quarterly, annual, and biennial carrier deadline onto one repeating calendar eliminates fines and out-of-service surprises.",
    secondaryImage: "/images/lessons/paperwork-checklist.jpg",
    secondaryAlt:
      "Audit-ready DOT compliance binder containing driver qualification, drug consortium, and maintenance files",
    secondaryCaption:
      "Consistent monthly recordkeeping turns a New Entrant Safety Audit into a calm, routine checkup.",
    publishedDate: "2026-09-24",
    updatedDate: "2026-10-20",
    readMinutes: 8,
    quickAnswer:
      "Every active interstate motor carrier runs on five core recurring compliance cycles: (1) Quarterly IFTA fuel tax returns due April 30, July 31, October 31, and January 31; (2) Annual IRS Form 2290 Heavy Vehicle Use Tax due August 31 (or end of the month following first highway use); (3) Annual Unified Carrier Registration (UCR) due before January 1; (4) Annual DOT Drug & Alcohol Consortium enrollment + annual Clearinghouse query + annual vehicle inspection & MVR review; and (5) Biennial Form MCS-150 update every two years based on your USDOT number.",
    keyTakeaways: [
      "Quarterly IFTA returns are still mandatory even if your truck sat parked with zero miles during a quarter—you must file a 'zero return' to avoid penalties and license suspension.",
      "Your Biennial MCS-150 month and odd/even year are determined right inside the last two digits of your USDOT number.",
      "Annual IRS Form 2290 tax year runs July 1 through June 30, with annual renewal due August 31 for trucks already in service in July.",
      "Circle Network members with QP have processing fees waived on New Authority Application, LLC Setup, EIN Assistance, BOC-3, SCAC, UCR Registration, Form 2290 Assistance, IRP Setup, IFTA Setup and Renewal, the DOT binder, Drug & Alcohol Consortium, and MCS-150 Updates (government taxes/fees always separate).",
    ],
    diagram: {
      title: "Your Year-Round Motor Carrier Compliance Rhythm",
      subtitle:
        "Put four recurring reminders in your phone today and never pay a preventable late fee again.",
      steps: [
        {
          badge: "Quarterly",
          heading: "IFTA Fuel Tax Returns (4x / Yr)",
          detail:
            "Q1 due Apr 30 · Q2 due Jul 31 · Q3 due Oct 31 · Q4 due Jan 31 (plus annual IFTA license/decals renewal before Dec 31).",
        },
        {
          badge: "Mid-Year",
          heading: "IRS Form 2290 HVUT (Jul 1 – Aug 31)",
          detail:
            "Annual Heavy Vehicle Use Tax return for 55,000+ lb trucks; keep your stamped Schedule 1 for state IRP registration.",
        },
        {
          badge: "Fall / Q4",
          heading: "UCR, IFTA Decals & Clearinghouse",
          detail:
            "Renew annual UCR registration (opens Oct 1, due by Dec 31), annual IFTA decals, Drug Consortium, annual MVR, and Clearinghouse query.",
        },
        {
          badge: "Biennial",
          heading: "MCS-150 USDOT Update (2 Yrs)",
          detail:
            "Second-to-last USDOT digit = odd/even year; last USDOT digit = month due (1=Jan ... 9=Sep, 0=Oct).",
        },
      ],
    },
    sections: [
      {
        id: "master-calendar-table",
        heading: "How to decode every federal and state filing deadline at one glance",
        paragraphs: [
          "Compliance fines hurt twice: first at the agency window, and second at roadside scales or broker onboarding screens when an overdue MCS-150 or unpaid UCR flags your USDOT number. Fortunately, none of these dates are random.",
          "Look at the last two digits of your USDOT number right now to decode your MCS-150 Biennial Update schedule: if the next-to-last digit is ODD, you file in odd-numbered calendar years (2025, 2027); if EVEN, you file in even-numbered calendar years (2026, 2028). The very last digit tells you the exact month (1 = January, 2 = February ... 9 = September, 0 = October).",
        ],
        table: {
          caption: "Complete Motor Carrier Compliance Calendar & QP Schedule Reference",
          headers: ["Filing / Requirement", "Cycle & Due Date", "Who Must File", "QP Processing Tier Options*"],
          rows: [
            [
              "IFTA Quarterly Fuel Tax & Renewal",
              "Apr 30, Jul 31, Oct 31, Jan 31 + annual decals",
              "Qualified motor vehicles (26,001+ lbs or 3+ axles interstate)",
              "IFTA Renewal: $300 Std / $150 Disc / Free Circle",
            ],
            [
              "IRS Form 2290 (HVUT)",
              "Annual: Jul 1 – Aug 31 (or month after 1st use)",
              "Highway trucks 55,000+ lbs taxable gross weight",
              "$300 Std / $150 Disc / Free Circle",
            ],
            [
              "Unified Carrier Registration (UCR)",
              "Annual: opens Oct 1, enforce Jan 1",
              "Interstate motor carriers, brokers, & freight forwarders",
              "$199 Std / $99 Disc / Free Circle",
            ],
            [
              "DOT Drug & Alcohol Consortium",
              "Continuous annual random pool + annual query",
              "All CDL drivers & owner-operators (49 CFR Part 382)",
              "$398 Std / $199 Disc / Free Circle",
            ],
            [
              "Biennial Update (Form MCS-150)",
              "Every 2 years by USDOT last two digits",
              "Every active USDOT number holder",
              "$198 Std / $99 Disc / Free Circle",
            ],
            [
              "IRP Apportioned Plates & Annual DOT Inspection",
              "Annual by base-state fleet month / inspection date",
              "Interstate 26,001+ lb apportioned vehicles / all CMVs",
              "IRP Setup: $298 Std / $149 Disc / Free Circle",
            ],
          ],
        },
        callout: {
          title: "*Government Taxes & Fees Always Separate",
          body: "Fuel taxes owed under IFTA, federal IRS Form 2290 tax amounts, UCR state-tier fees, and state IRP registration fees are statutory government charges set by the agencies and paid separately in every tier.",
        },
      },
      {
        id: "new-entrant-safety-audit",
        heading: "Don't forget your first-year FMCSA New Entrant Safety Audit",
        paragraphs: [
          "During your first 18 months of new interstate operations (with safety audits typically scheduled within the first 12 months), FMCSA evaluates whether you have basic safety management controls in place. Keep four folders spotless from week one: Driver Qualification File (including medical card and MVR), Drug & Alcohol Program records (pre-employment test, random consortium enrollment, Clearinghouse queries), Hours-of-Service ELD logs + supporting fuel/toll receipts, and Vehicle Maintenance files + annual periodic DOT inspection report.",
        ],
      },
    ],
    shortKeywords: [
      { keyword: "UCR & Form 2290 Guide", to: "/articles/ucr-mcs-150-form-2290-compliance-guide" },
      { keyword: "Quarterly IFTA Filing", to: "/articles/ifta-and-irp-plates-guide" },
      { keyword: "MCS-150 Biennial Update", to: "/articles/ucr-mcs-150-form-2290-compliance-guide" },
      { keyword: "New Entrant Safety Audit", to: "/articles/new-entrant-dot-safety-audit-checklist" },
      { keyword: "Check My MCS-150 Date", to: "/already-applied" },
      { keyword: "Circle Fee Waivers", to: "/circle-network" },
      { keyword: "Full Service Schedule", to: "/free-authority-setup" },
    ],
    longKeywords: [
      {
        keyword: "how to calculate MCS-150 biennial update due date from USDOT number",
        to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
      },
      {
        keyword: "quarterly IFTA fuel tax due dates and zero mileage return rules",
        to: "/articles/ifta-and-irp-plates-guide",
      },
      {
        keyword: "automatic failure violations on FMCSA New Entrant Safety Audit",
        to: "/articles/new-entrant-dot-safety-audit-checklist",
      },
      {
        keyword: "annual UCR registration deadlines for one-truck owner-operators",
        to: "/articles/ucr-mcs-150-form-2290-compliance-guide",
      },
      {
        keyword: "official UCR Plan national registration portal",
        to: "https://plan.ucr.gov/",
        external: true,
      },
      {
        keyword: "FMCSA official Biennial Update MCS-150 instructions",
        to: "https://www.fmcsa.dot.gov/registration/updating-your-registration",
        external: true,
      },
    ],
    externalArticles: [
      {
        title: "Updating Your Registration (Biennial MCS-150 Schedule)",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration/updating-your-registration",
        summary:
          "Official FMCSA table showing exact MCS-150 filing months and odd/even year rules based on your USDOT number.",
      },
      {
        title: "Unified Carrier Registration (UCR) Plan Official Portal",
        publisher: "UCR.gov",
        url: "https://plan.ucr.gov/",
        summary:
          "Official government-sanctioned portal for annual UCR registration across participating states.",
      },
      {
        title: "International Fuel Tax Agreement (IFTA, Inc.) Carrier Resources",
        publisher: "IFTA, Inc.",
        url: "https://www.iftach.org/",
        summary:
          "Quarterly tax rate matrices, jurisdiction rules, and quarterly due date schedules across US states and Canadian provinces.",
      },
    ],
    relatedArticleSlugs: [
      "ucr-mcs-150-form-2290-compliance-guide",
      "ifta-and-irp-plates-guide",
      "new-entrant-dot-safety-audit-checklist",
    ],
    faqs: [
      {
        q: "Do I still have to file a quarterly IFTA return if my truck ran zero miles this quarter?",
        a: "Yes! Every active IFTA licensee must file a quarterly return by April 30, July 31, October 31, and January 31 even if zero miles were driven and zero gallons were purchased during that quarter. Skipping a zero return triggers late penalties and can suspend your IFTA license.",
      },
      {
        q: "What happens if I miss my Biennial MCS-150 update deadline?",
        a: "FMCSA can deactivate your USDOT number and assess civil penalties for failing to complete your Biennial Update—and freight brokers immediately see an overdue MCS-150 date on SAFER. You can check your exact last MCS-150 date right now on our Already Applied lookup tool.",
      },
      {
        q: "What triggers an automatic failure in an FMCSA New Entrant Safety Audit?",
        a: "Under 49 CFR 385.321, automatic failure violations include operating without a random drug & alcohol testing program/consortium for CDL drivers, using a driver without a valid CDL or medical certificate, failing to keep Hours-of-Service records, or operating a vehicle without required annual DOT periodic inspection or out-of-service repairs.",
      },
      {
        q: "Is there any FMCSA government filing fee for submitting Form MCS-150?",
        a: "No—FMCSA charges $0 government fee when you update Form MCS-150 directly through your FMCSA portal account. If you want QP Trucking Solutions to manage and file your MCS-150 Update, the QP processing fee is $198 Standard, $99 Factoring/Insurance, or Free for Circle Network members.",
      },
      {
        q: "When does UCR registration open each year?",
        a: "Annual Unified Carrier Registration typically opens on October 1 for the upcoming registration year and must be completed before January 1 enforcement begins.",
      },
      {
        q: "How long must I keep fuel receipts and mileage records for an IFTA/IRP audit?",
        a: "IFTA requires carriers to retain detailed distance records (routes, beginning/ending odometer readings, state-line miles) and fuel receipts showing date, seller, gallons, fuel type, and unit number for four years from the return due date.",
      },
    ],
  },
  {
    slug: "understanding-the-circle-network-offer",
    number: "4.2",
    categoryId: "running-your-company",
    categoryTitle: "Running Your Company",
    title: "Understanding the Circle Network offer",
    metaTitle: "QP Circle Network Offer & Processing Fee Tiers",
    metaDescription:
      "Plain-English walkthrough of QP Trucking Solutions' three pricing tiers (Standard, 50% Off Factoring/Insurance, and Circle Network waivers) and fine print.",
    summary:
      "How QP's processing-fee waivers work, who qualifies for each tier, and what Circle Network membership means for your filing costs.",
    heroImage: "/images/lessons/circle-network-offer.jpg",
    heroAlt:
      "Modern commercial semi-truck refueling at diesel travel plaza canopy using fleet fuel discount card",
    heroCaption:
      "Connecting freight factoring, preferred insurance, fuel discounts, and compliance filings under one roof reduces recurring back-office friction.",
    secondaryImage: "/images/lessons/insurance-ready.jpg",
    secondaryAlt:
      "Carrier reviewing factoring, insurance, and compliance schedule with a QP specialist",
    secondaryCaption:
      "Every tier rule, included service, and separate government charge is published upfront before you ever sign an agreement.",
    publishedDate: "2026-09-24",
    updatedDate: "2026-10-20",
    readMinutes: 6,
    quickAnswer:
      "QP Trucking Solutions publishes three clear processing-fee tiers: (1) Standard Schedule pricing open to any carrier ordering individual filings, (2) 50% Discounted Tier for carriers who are either a QP factoring client OR a QP insurance client (plus fuel discount network access), and (3) Circle Network Membership for carriers who BOTH factor with QP AND insure through a preferred insurance vendor—waiving QP processing fees on most scheduled services (with New Authority Application Circle pricing confirmed with your representative, and all government fees always separate).",
    keyTakeaways: [
      "All educational lessons, articles, and readiness tools in Trucking Authority University are 100% free with zero obligation.",
      "One relationship (Factoring OR Insurance) cuts most published QP processing fees by 50% and unlocks access to the Nation's Largest Fuel Discount Network.",
      "Two relationships (QP Factoring PLUS a Preferred Insurance Vendor) qualify you for Circle Network—where every listed QP processing fee ($300 LLC, $200 EIN, $300 Authority Application, $198 BOC-3, $199 SCAC, $300 Form 2290, $298 IRP Setup, $298 IFTA Setup, $198 DOT Binder, $398 Drug Consortium, $199 UCR, $198 MCS-150, compliance guides) is free.",
      "Fine print, always plain: government agency fees are always separate, IRP renewal is not on the schedule, New Authority Circle pricing is confirmed with your rep, and third-party truck/insurance/fuel expenses remain your own business costs.",
    ],
    diagram: {
      title: "How QP's Three Processing-Fee Tiers Work",
      subtitle:
        "Transparent eligibility rules—see where your operation lands in 10 seconds.",
      steps: [
        {
          badge: "Tier 1",
          heading: "Standard Schedule",
          detail:
            "Open to any carrier ordering one-off or packaged filings at published processing rates.",
        },
        {
          badge: "Tier 2",
          heading: "Factoring OR Insurance (50% Off)",
          detail:
            "Use either QP Factoring OR QP Insurance to unlock discounted schedule fees + Nation's Largest Fuel Discount Network.",
        },
        {
          badge: "Tier 3",
          heading: "Circle Network (Most Fees Free)",
          detail:
            "Combine QP Factoring + Preferred Insurance Vendor to waive QP processing fees on most scheduled filings.",
        },
        {
          badge: "Always True",
          heading: "Government Fees Separate",
          detail:
            "Agency fees paid to FMCSA, IRS, UCR, and state DMVs are separate in every tier; work begins only after a signed agreement.",
        },
      ],
    },
    sections: [
      {
        id: "why-circle-exists",
        heading: "Why can QP waive processing fees inside the Circle Network?",
        paragraphs: [
          "Most filing services make money only once—charging steep upfront package fees when you open your company, then disappearing the moment you start hauling. When your factoring, preferred insurance, and compliance live under separate roofs, nobody coordinates your Certificate of Insurance with your authority status, or reminds you when your MCS-150 or UCR comes around next year.",
          "With QP Trucking Solutions, active carriers who factor invoices with QP and place coverage through a preferred insurance vendor have ongoing commercial back-office relationships under one team. That makes it sustainable for QP to waive its own paperwork processing fees across almost the entire published schedule—from one-time startup filings like LLC, EIN, BOC-3, SCAC, IRP Setup, and IFTA Setup to recurring compliance items like UCR, MCS-150, Form 2290 Assistance, IFTA Renewal, and Drug & Alcohol Consortium.",
        ],
        table: {
          caption: "What Circle Network Covers vs. What Remains Separate",
          headers: ["Category", "Circle Network Treatment", "Important Details"],
          rows: [
            [
              "Most Published QP Processing Fees",
              "Waived ($0 QP Processing Fee)",
              "Covers LLC, EIN, BOC-3, SCAC, Form 2290, IRP Setup, IFTA Setup/Renewal, Binder/PDF, Consortium, MCS-150, UCR",
            ],
            [
              "New Authority Application Processing",
              "Confirm with QP Representative",
              "Circle treatment for New Authority Application is confirmed directly with your rep before relying on it",
            ],
            [
              "Federal & State Government Fees",
              "Paid Separately by Carrier",
              "FMCSA fees, state LLC fees, IRS 2290 tax, state IRP plates, and UCR tier fees belong to agencies",
            ],
            [
              "Fuel Discount Network Access",
              "Included for Factoring/Insurance Clients",
              "Access to the Nation's Largest Fuel Discount Network at participating travel centers",
            ],
          ],
        },
      },
      {
        id: "talk-before-deciding",
        heading: "How to find out your exact tier in one plain conversation",
        paragraphs: [
          "Not sure which filings apply to your truck weight or home state, or whether your current insurance carrier is already a preferred vendor? Request a free consultation or call 833-ROAD-HOG (833-762-3464) Monday–Friday, 9 AM–5 PM ET. We never collect payment or sensitive documents through our website—work starts only when you sign a clear service agreement.",
        ],
      },
    ],
    shortKeywords: [
      { keyword: "Circle Network Details", to: "/circle-network" },
      { keyword: "Full Fee Schedule", to: "/free-authority-setup" },
      { keyword: "Offer Terms & Conditions", to: "/offer-terms" },
      { keyword: "Freight Factoring Guide", to: "/articles/freight-factoring-vs-quick-pay-guide" },
      { keyword: "Commercial Insurance Guide", to: "/articles/commercial-truck-insurance-requirements" },
      { keyword: "Startup Budget Guide", to: "/articles/trucking-company-startup-costs-breakdown" },
      { keyword: "Free Consultation", to: "/contact" },
    ],
    longKeywords: [
      {
        keyword: "how to qualify for free trucking compliance processing fees",
        to: "/circle-network",
      },
      {
        keyword: "full schedule of QP Trucking Solutions processing fees",
        to: "/free-authority-setup",
      },
      {
        keyword: "fuel discount cards and freight factoring for owner-operators",
        to: "/articles/freight-factoring-vs-quick-pay-guide",
      },
      {
        keyword: "difference between waived processing fees and government fees",
        to: "/offer-terms",
      },
      {
        keyword: "already applied for authority check my FMCSA status",
        to: "/already-applied",
      },
      {
        keyword: "FMCSA official registration overview for self-filers",
        to: "https://www.fmcsa.dot.gov/registration",
        external: true,
      },
    ],
    externalArticles: [
      {
        title: "FMCSA Motor Carrier Registration Portal (Self-Filing Option)",
        publisher: "FMCSA (U.S. Department of Transportation)",
        url: "https://www.fmcsa.dot.gov/registration",
        summary:
          "Every carrier can always file directly with FMCSA without third-party processing fees—review official agency portals anytime.",
      },
      {
        title: "IRS Trucking Tax Center (Direct e-File Partners & Rules)",
        publisher: "Internal Revenue Service (IRS.gov)",
        url: "https://www.irs.gov/businesses/small-businesses-self-employed/trucking-tax-center",
        summary:
          "Official IRS resource explaining federal Heavy Highway Vehicle Use Tax obligations and Schedule 1 rules.",
      },
      {
        title: "UCR Plan Official State Participation & Fee Brackets",
        publisher: "UCR.gov",
        url: "https://plan.ucr.gov/",
        summary:
          "See official fleet-size fee brackets set annually by the Unified Carrier Registration Plan.",
      },
    ],
    relatedArticleSlugs: [
      "trucking-company-startup-costs-breakdown",
      "freight-factoring-vs-quick-pay-guide",
      "commercial-truck-insurance-requirements",
    ],
    faqs: [
      {
        q: "How do I qualify for QP's Circle Network tier?",
        a: "Carriers qualify for Circle Network membership when they both factor freight invoices with QP Trucking Solutions AND place commercial truck insurance through a preferred insurance vendor.",
      },
      {
        q: "What if I only factor with QP, or only use QP insurance?",
        a: "Using either QP factoring alone OR QP insurance alone moves you immediately from Standard pricing to the Discounted tier—cutting 50% off published processing fees on almost every filing on our schedule (DOT Compliance PDF and Binder are $99 and $198 Standard, or $99 each for factoring/insurance clients, unless waived under Circle)—plus access to the Nation's Largest Fuel Discount Network.",
      },
      {
        q: "Is the New Authority Application free under Circle Network?",
        a: "The New Authority Application is $300 ancillary-only, $150 for factoring or insurance clients, and free processing inside Circle Network on our published schedule—government fees remain separate.",
      },
      {
        q: "Do Circle Network waivers apply to annual renewals too, or only first-day setup?",
        a: "Active Circle Network members receive waived QP processing fees on listed recurring items as well—including annual UCR Registration, annual Form 2290 Assistance, IFTA Renewal, annual Drug & Alcohol Consortium, and biennial MCS-150 Updates—while government agency fees always remain separate.",
      },
      {
        q: "Am I locked into buying services just by submitting the website form?",
        a: "Never. Submitting the inquiry form requests a free consultation with a QP representative. No payment details are collected on this website, and work starts only after a signed service agreement and payment or approved fee waiver.",
      },
      {
        q: "Can I use Trucking Authority University's lessons to file everything myself?",
        a: "100% yes! Every lesson, checklist, compliance calendar, and web article on FreeTruckingAuthority.com is published freely so you can self-file directly with federal and state agencies if you prefer.",
      },
    ],
  },
];
