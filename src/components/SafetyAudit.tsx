import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck,
  Search,
  ChevronRight
} from "lucide-react";

interface SafetyAuditProps {
  onBack: () => void;
  onStart: (dotNumber: string) => void;
}

type AuditTab = "new-entrant" | "compliance-reviews" | "corrective-action" | "rating-upgrade";

export default function SafetyAudit({ onBack, onStart }: SafetyAuditProps) {
  const [dotNumber, setDotNumber] = useState("");
  const [activeTab, setActiveTab] = useState<AuditTab>("new-entrant");

  const tabs = [
    { id: "new-entrant", label: "New Entrant Audit" },
    { id: "compliance-reviews", label: "Compliance Reviews" },
    { id: "corrective-action", label: "Corrective Action Plan" },
    { id: "rating-upgrade", label: "Safety Rating Upgrade" },
  ];

  const auditServices = [
    "New Entrant Audit",
    "Compliance Reviews",
    "Compliance Investigations",
    "Corrective Action Plan",
    "Safety Rating Upgrade"
  ];

  const content = {
    "new-entrant": {
      title: "What Is A New Entrant Safety Audit?",
      paragraphs: [
        "If you’ve recently acquired a USDOT number and/or an Operating Authority (MC Number), you’re automatically enrolled in the Federal Motor Carrier Safety Administration (FMCSA) New Entrant Program. This program entails an 18-month monitoring period during which you’re expected to familiarize yourself with the Federal Motor Carrier Safety Regulations (FMCSRs) relevant to your operations.",
        "Your responsibilities during this period include setting up mandatory programs such as DOT drug and alcohol testing, maintaining driver qualification files, ensuring regular vehicle maintenance, and preparing for the New Entrant Safety Audit (NESA). Typically, the NESA occurs within the first three to six months of obtaining your DOT number.",
        "The purpose of the audit is to assess your safety management controls and ensure your readiness to operate safely on national roads. It also offers an opportunity to identify and address any shortcomings in compliance with FMCSRs."
      ]
    },
    "compliance-reviews": {
      title: "What Is A Compliance Review?",
      paragraphs: [
        "A Compliance Review is an on-site examination of a motor carrier's operations, such as drivers' hours of service, maintenance and inspection, driver qualification, commercial drivers' license requirements, financial responsibility, accidents, hazardous materials, and other safety and economic regulations.",
        "The objective of a Compliance Review is to determine whether a motor carrier meets the safety fitness standard. A review may result in the assignment of a safety rating (Satisfactory, Conditional, or Unsatisfactory).",
        "Carriers with a Conditional or Unsatisfactory rating may face increased insurance premiums, loss of customers, and potential federal fines or out-of-service orders."
      ]
    },
    "corrective-action": {
      title: "What Is A Corrective Action Plan (CAP)?",
      paragraphs: [
        "A Corrective Action Plan (CAP) is a detailed document submitted to the FMCSA that outlines the specific steps a motor carrier will take to address safety violations and deficiencies identified during an audit or investigation.",
        "An effective CAP must identify the root cause of the violations, describe the new policies or procedures implemented to prevent recurrence, and provide evidence of training and monitoring.",
        "Successfully implementing a CAP is often a requirement for carriers seeking to upgrade an Unsatisfactory or Conditional safety rating or to avoid federal enforcement actions."
      ]
    },
    "rating-upgrade": {
      title: "What Is A Safety Rating Upgrade?",
      paragraphs: [
        "A Safety Rating Upgrade is the process by which a motor carrier petitions the FMCSA to improve its assigned safety rating (e.g., from Conditional to Satisfactory).",
        "To qualify for an upgrade, the carrier must demonstrate that it has taken corrective actions to address the deficiencies that led to the lower rating and that it is now in full compliance with safety regulations.",
        "This process typically involves submitting a formal request along with supporting documentation, such as a completed Corrective Action Plan and evidence of sustained safety improvements."
      ]
    }
  };

  const handleStart = (e: FormEvent) => {
    e.preventDefault();
    onStart(dotNumber.trim());
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-12">
        <button 
          onClick={onBack}
          className="flex items-center text-navy/60 hover:text-navy mb-8 font-bold transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Main Search Area */}
          <div className="lg:col-span-2 text-center lg:text-left pt-8">
            <h1 className="text-3xl md:text-5xl font-black text-navy mb-4">DOT Safety Audit</h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10">Enter your USDOT number for a free audit-readiness assessment</p>
            
            <form onSubmit={handleStart} className="max-w-xl mx-auto lg:mx-0">
              <div className="relative mb-6">
                <input 
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter USDOT Number here"
                  value={dotNumber}
                  onChange={(e) => setDotNumber(e.target.value.replace(/\D/g, "").slice(0, 8))}
                  className="w-full px-6 py-5 bg-white border-2 border-gray-200 rounded-2xl focus:border-blue-600 focus:ring-0 transition-all text-lg shadow-sm"
                />
                <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
              </div>
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 sm:py-5 px-10 rounded-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-600/20 text-lg sm:text-xl tracking-wider uppercase"
              >
                GET STARTED
              </button>
            </form>
          </div>

          {/* Audit Service Types Card */}
          <div className="bg-white rounded-3xl border-2 border-blue-100 p-8 shadow-xl shadow-blue-600/5">
            <h3 className="text-xl font-black text-navy mb-6">Audit Service Types:</h3>
            <ul className="space-y-4">
              {auditServices.map((service, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <div className="bg-blue-600 rounded-full p-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-navy/80">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Info Tabs Section */}
      <div className="border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Tabs Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex lg:block overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as AuditTab)}
                    className={`flex-shrink-0 lg:w-full text-left px-4 sm:px-6 py-3 lg:py-5 text-sm lg:text-base font-bold transition-all flex items-center justify-between group whitespace-nowrap ${
                      activeTab === tab.id 
                        ? "bg-white text-blue-600 border-b-4 lg:border-b-0 lg:border-l-4 border-blue-600" 
                        : "text-navy/60 hover:bg-gray-50 hover:text-navy"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === tab.id ? "translate-x-1" : "opacity-0 group-hover:opacity-100"}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm border border-gray-200 min-h-[300px] lg:min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2 className="text-xl md:text-3xl font-black text-navy mb-6 sm:mb-8">
                      {content[activeTab].title}
                    </h2>
                    <div className="space-y-6">
                      {content[activeTab].paragraphs.map((p, i) => (
                        <p key={i} className="text-gray-600 text-base sm:text-lg leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Banner */}
      <div className="bg-navy py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <ShieldCheck className="w-16 h-16 text-amber mx-auto mb-6" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Protect Your Operating Authority</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg mb-8 sm:mb-10">
            Our compliance experts have helped thousands of carriers successfully navigate DOT safety audits and maintain their Satisfactory ratings.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-amber text-navy font-black py-4 px-12 rounded-xl hover:bg-amber/90 transition-all"
          >
            GET STARTED NOW
          </button>
        </div>
      </div>
      {/* SEO Section */}
      <div className="bg-gray-50 border-t border-gray-100 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm leading-relaxed italic">
            Navigating a DOT safety audit doesn't have to be overwhelming. We offer a <strong>free safety audit checklist</strong> and <strong>free compliance consultations</strong> to help you prepare. Whether you're a new entrant or looking for a <strong>free safety rating review</strong>, our experts provide the guidance you need to stay on the road. Get your <strong>free audit readiness assessment</strong> today and ensure your trucking business remains fully compliant with FMCSA regulations.
          </p>
        </div>
      </div>
    </div>
  );
}
