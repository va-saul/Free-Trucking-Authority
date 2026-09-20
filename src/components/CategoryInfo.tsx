import { motion } from "motion/react";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle,
  FileText,
  ShieldCheck,
  ClipboardCheck,
  Users,
  MapPin,
  Truck
} from "lucide-react";

export type InfoCategory = "dot-number" | "ucr" | "mcs-150" | "boc-3" | "clearinghouse" | "ca-number" | "safety-audit";

interface CategoryInfoProps {
  category: InfoCategory;
  onBack: () => void;
  onStart: () => void;
}

export default function CategoryInfo({ category, onBack, onStart }: CategoryInfoProps) {
  const content = {
    "dot-number": {
      title: "USDOT Registration",
      subtitle: "USDOT Number registration portal for all entities, including motor carriers, brokers and freight forwarders.",
      whatIs: "If you’re new to the transportation industry, you might not be familiar with a DOT number. Essentially, DOT numbers are a series of digits serving as an identifier for your company, recognized by the FMCSA (Federal Motor Carrier Safety Administration).",
      details: [
        "The FMCSA utilizes this number to oversee your company’s safety record and track compliance information gathered from incidents.",
        "Whether you’re involved in transporting cargo, passengers, or hazardous materials, obtaining a DOT number is essential.",
        "Typically, these numbers consist of 8 digits."
      ],
      consequences: "Operating without a USDOT # poses serious risks. Carriers may face being put Out of Service and subject to significant fines.",
      requirements: [
        "Legal business name, DBA and entity type (LLC, Corp, Sole Prop)",
        "EIN (or SSN for sole proprietors)",
        "Physical business address (no PO Box) and mailing address",
        "Operation type: interstate / intrastate, for-hire / private",
        "Cargo types, hazmat and passenger details",
        "Vehicle counts by type (owned vs leased) and driver counts",
        "Name & title of the company official who certifies the filing"
      ],
      timing: "Same day",
      fee: "Free from FMCSA · service fee applies",
      whoNeeds: [
        "Vehicles weighing over 10,001 lbs",
        "Operating commercial vehicles interstate",
        "Transporting 9-15 passengers for hire",
        "Transporting 15+ people for any purpose",
        "Moving hazardous materials",
        "Operating as a Broker or Freight Forwarder"
      ],
      seoText: "Our USDOT registration service is designed to get you on the road faster. We offer a free DOT number search and a free compliance consultation for all new trucking companies. Whether you need a new USDOT number or a free authority check, our experts are here to help you navigate the FMCSA registration process with ease."
    },
    "ucr": {
      title: "UCR Registration",
      subtitle: "Unified Carrier Registration Renewal to stay compliant with DOT and FMCSA.",
      whatIs: "UCR Registration (Unified Carrier Registration) is a federally mandated program essential for motor carriers and businesses engaged in interstate commerce. This program necessitates the registration and annual filing of fleets.",
      details: [
        "Compliance with UCR is crucial for your commercial transportation business.",
        "Failure to register may result in the inability to operate or potential removal from the road.",
        "Currently, 41 U.S. states are part of the UCR registration."
      ],
      consequences: "If caught driving across state lines without UCR, authorities can detain your vehicle, and you may face fines ranging from $50 to $2000 per day.",
      requirements: [
        "USDOT number (and MC number if you have one)",
        "Legal business name and base state",
        "Number of commercial vehicles operated interstate (power units, not trailers)",
        "Registrant type: motor carrier, broker, freight forwarder or leasing company",
        "Whether any prior-year UCR fees are unpaid"
      ],
      timing: "Same day",
      fee: "$46 – $44,836 government fee by fleet size · service fee applies",
      whoNeeds: [
        "Motor carriers of property (for-hire and private)",
        "For-hire passenger motor carriers (10+ passengers)",
        "Leasing companies without drivers",
        "Freight Forwarders (FF)",
        "Brokers"
      ],
      seoText: "Stay compliant with Unified Carrier Registration (UCR) and avoid costly fines. We provide a free UCR status check and free registration quotes for fleets of all sizes. Our UCR renewal service ensures your interstate authority remains active without the hassle of complex government portals."
    },
    "mcs-150": {
      title: "MCS-150 Biennial Update",
      subtitle: "Update your USDOT and operating authority records with FMCSA every two years.",
      whatIs: "The MCS-150 is a mandatory form required by the FMCSA for obtaining or renewing your USDOT number. Every motor carrier is required to update their details with FMCSA every two years.",
      details: [
        "FMCSA utilizes your business details to compute a safety score via its CSA program.",
        "Accurate mileage (VMT) is crucial as it affects safety calculations and insurance premiums.",
        "You must also file if you change your address, name, or operating authority."
      ],
      consequences: "If you don’t finish your Biennial Update, your USDOT Number may be deleted. Fines can reach up to $1,000 per day, maxing at $10,000.",
      requirements: [
        "USDOT number and the EIN/SSN on file (FMCSA uses it to verify you)",
        "Reason for filing: biennial, address, name, fleet change, reactivate or deactivate",
        "Current physical & mailing address, phone and email",
        "Vehicle counts by type (trucks, tractors, trailers, buses)",
        "Driver counts (total, CDL, beyond 100 air-miles)",
        "Total miles driven last calendar year",
        "Company official name & title"
      ],
      timing: "1 business day",
      fee: "Free from FMCSA · service fee applies",
      whoNeeds: [
        "Every 2 years (Biennial Update)",
        "When changing business address",
        "When changing company name",
        "When adding/reducing fleet size",
        "When becoming a hazmat carrier"
      ],
      seoText: "The MCS-150 biennial update is critical for maintaining your safety score. We offer a free MCS-150 deadline reminder and a free DOT record review to ensure your VMT and driver counts are accurate. Don't risk a $10,000 fine—get a free compliance audit from our filing experts today."
    },
    "boc-3": {
      title: "BOC-3 Processing Agent",
      subtitle: "Designation of Agents for Service of Process - a federal requirement in the US.",
      whatIs: "A BOC-3 filing assigns a designated process agent responsible for accepting legal documents on behalf of a transportation company in each state where they operate.",
      details: [
        "Only a designated process agent is eligible to submit the BOC-3 filing online.",
        "Brokers or freight forwarders without vehicles can file on their own behalf.",
        "A 'Blanket Designation' covers every state and the District of Columbia."
      ],
      consequences: "BOC-3 must be sent within 90 days of authority publication. Failure results in dismissal of your Operating Authority application and loss of fees.",
      requirements: [
        "USDOT number and MC/FF docket number (or pending application date)",
        "Legal name and principal address exactly as on your FMCSA record",
        "Entity type: motor carrier, broker or freight forwarder",
        "Name & title of the authorized signer",
        "Reason: new authority, reinstatement or agent change"
      ],
      timing: "Same day once MC is issued",
      fee: "No FMCSA fee · one-time blanket agent fee",
      whoNeeds: [
        "New Motor Carriers",
        "Brokers",
        "Freight Forwarders",
        "Reinstating revoked authority"
      ],
      seoText: "BOC-3 process agents are a federal requirement for all motor carriers. We provide a free BOC-3 filing status check and free process agent consultations. Secure your operating authority with our blanket designation service and get a free copy of your filed BOC-3 form for your records."
    },
    "clearinghouse": {
      title: "FMCSA Clearinghouse",
      subtitle: "Drug & Alcohol Online Registration to stay compliant with DOT and FMCSA.",
      whatIs: "The Clearinghouse is a robust online database providing real-time drug and alcohol program violations for CDL and CLP holders.",
      details: [
        "Ensures transparency for employers, FMCSA, SDLAs, and law enforcement.",
        "Helps catch violations early to ensure drivers get help before returning to the road.",
        "Mandated by Congress and managed by the Secretary of Transportation."
      ],
      consequences: "Employers who don’t comply are subject to criminal penalties and/or civil fines up to $2,500 for each offense.",
      requirements: [
        "USDOT number and legal business name",
        "Login.gov account (FMCSA requires the account holder to verify identity)",
        "Number of CDL drivers (include yourself if you drive)",
        "Name of your C/TPA – or we enroll you in a consortium",
        "Drivers: CDL state of issuance & number",
        "Which queries you need: pre-employment (full) or annual (limited)"
      ],
      timing: "1–2 business days",
      fee: "Query plan from $1.25/query · service fee applies",
      whoNeeds: [
        "Interstate and Intrastate motor carriers",
        "Passenger carriers & School bus drivers",
        "Limousine & Municipal vehicle drivers",
        "Owner-operators",
        "Construction equipment operators"
      ],
      seoText: "Comply with the FMCSA Drug & Alcohol Clearinghouse regulations effortlessly. We offer free Clearinghouse registration guides and free query balance checks for employers. Stay safe and compliant with our comprehensive DACH management services and free regulatory updates."
    },
    "ca-number": {
      title: "California (CA) Number",
      subtitle: "Required for intrastate commercial operations within California.",
      whatIs: "A CA Number is an identification number issued by the California Highway Patrol (CHP) for motor carriers operating within the state.",
      details: [
        "Required for most commercial vehicles over 10,000 lbs GVWR.",
        "Necessary for obtaining a Motor Carrier Permit (MCP).",
        "Must be displayed on both sides of the vehicle."
      ],
      consequences: "Operating without a valid CA Number or MCP can lead to impoundment of vehicles and heavy state-level fines.",
      requirements: [
        "Active USDOT number (CHP will not issue a CA# without one)",
        "Federal EIN and legal business name",
        "California terminal/business address (if any)",
        "For-hire or private, hazmat, household goods",
        "Vehicle list: VIN, plate number & state for every vehicle (for the MCP)",
        "Proof of liability insurance and workers' comp (or exemption)"
      ],
      timing: "1–3 business days (CA#) · 2–4 weeks (MCP)",
      fee: "DMV MCP fee by fleet size · service fee applies",
      whoNeeds: [
        "Intrastate CA Carriers",
        "Interstate carriers picking up/dropping in CA",
        "For-hire and Private carriers in CA"
      ],
      seoText: "Operating in California requires specialized state compliance. We offer a free CA number search and free MCP (Motor Carrier Permit) consultations. Our experts provide a free California compliance review to ensure your intrastate operations meet all CHP and DMV requirements."
    },
    "safety-audit": {
      title: "DOT Safety Audit Help",
      subtitle: "Professional representation and preparation for FMCSA safety audits.",
      whatIs: "A Safety Audit is an examination of a motor carrier's operations to provide educational and technical assistance on safety and operational compliance.",
      details: [
        "New Entrants are typically audited within the first 12 months.",
        "Audits focus on driver qualifications, maintenance, and HOS records.",
        "Failure can lead to a 'Proposed Unsatisfactory' rating."
      ],
      consequences: "Failing a safety audit can result in the revocation of your USDOT registration and operating authority.",
      requirements: [
        "USDOT number and the type of audit (new entrant, compliance review, CAP, upgrade)",
        "Audit notice / scheduled date if you received one",
        "Fleet & driver counts, hazmat / passenger status",
        "Driver qualification files, HOS/ELD records, drug & alcohol program records",
        "Vehicle maintenance, inspection and DVIR records",
        "Accident register and insurance (MCS-90)"
      ],
      timing: "Free assessment within 1 business day",
      fee: "Free consultation · representation quoted",
      whoNeeds: [
        "New Entrant Carriers",
        "Carriers with high CSA scores",
        "Carriers involved in major accidents",
        "Carriers requesting rating upgrades"
      ],
      seoText: "Prepare for your DOT safety audit with confidence. We provide a free safety audit checklist and a free mock audit consultation to identify compliance gaps. Our experts offer free corrective action plan (CAP) reviews to help you maintain a satisfactory safety rating and protect your business."
    }
  };

  const current = content[category];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-navy/60 hover:text-navy mb-8 font-bold transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </button>

      <div className="space-y-8 sm:space-y-12">
        {/* Header Section */}
        <div className="bg-navy rounded-3xl p-6 sm:p-8 md:p-12 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-black mb-4 sm:mb-6">{current.title}</h1>
            <p className="text-base sm:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed">
              {current.subtitle}
            </p>
            <button 
              onClick={onStart}
              className="w-full sm:w-auto justify-center bg-amber text-navy font-black py-4 px-10 rounded-xl hover:bg-amber/90 transition-all transform hover:scale-105 flex items-center space-x-2"
            >
              <span>START REGISTRATION</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 hidden lg:block">
            <Truck className="w-full h-full" />
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            {/* What is it */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3 text-amber">
                <HelpCircle className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-navy">What is {current.title}?</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {current.whatIs}
              </p>
              <div className="space-y-2">
                {current.details.map((detail, i) => (
                  <p key={i} className="text-gray-600 leading-relaxed">• {detail}</p>
                ))}
              </div>
            </section>

            {/* Consequences */}
            <section className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-2xl space-y-3">
              <div className="flex items-center space-x-3 text-red-600">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="font-bold text-lg">Consequences for Non-Compliance</h3>
              </div>
              <p className="text-red-900/80 text-sm leading-relaxed">
                {current.consequences}
              </p>
            </section>

            {/* Do I Need One? */}
            <section className="space-y-6">
              <div className="flex items-center space-x-3 text-amber">
                <CheckCircle2 className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-navy">Who Needs {current.title}?</h2>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {current.whoNeeds.map((item, i) => (
                  <li key={i} className="flex items-start space-x-2 text-gray-600 text-sm">
                    <Check className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Requirements */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3 text-amber">
                <FileText className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-navy">What you'll need to have ready</h2>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                {current.requirements.map((req, i) => (
                  <div key={i} className="flex items-center space-x-3 text-navy/80 text-sm font-medium">
                    <div className="w-2 h-2 bg-amber rounded-full"></div>
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar / States */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-navy mb-4 flex items-center">
                <ShieldCheck className="w-5 h-5 text-amber mr-2" />
                Compliance Guarantee
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Our filing agents ensure your application is 100% accurate before submission to the FMCSA. We handle the complexity so you can stay on the road.
              </p>
            </div>

            <div className="bg-amber/10 p-6 rounded-3xl border border-amber/20">
              <h3 className="font-bold text-navy mb-3 flex items-center">
                <ClipboardCheck className="w-5 h-5 text-amber mr-2" />
                Fast Processing
              </h3>
              <p className="text-sm text-navy/70 leading-relaxed mb-1">
                <span className="font-bold">Typical turnaround:</span> {current.timing}
              </p>
              <p className="text-sm text-navy/70 leading-relaxed mb-4">
                <span className="font-bold">Cost:</span> {current.fee}
              </p>
              <button 
                onClick={onStart}
                className="w-full bg-navy text-white text-xs font-bold py-3 rounded-xl hover:bg-navy/90 transition-all"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-gray-50 rounded-3xl p-8 text-center border border-gray-100">
          <h2 className="text-2xl font-bold text-navy mb-4">Ready to get started?</h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Join thousands of carriers who trust us with their FMCSA and DOT compliance filings.
          </p>
          <button 
            onClick={onStart}
            className="bg-amber text-navy font-black py-4 px-12 rounded-xl hover:bg-amber/90 transition-all shadow-lg shadow-amber/20"
          >
            START YOUR FILING
          </button>
        </div>

        {/* SEO Section */}
        <div className="mt-16 pt-12 border-t border-gray-100">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-500 text-sm leading-relaxed italic">
              {current.seoText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth={3}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
