import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Info } from "lucide-react";

interface OperatingAuthorityProps {
  onBack: () => void;
  onStart: (dotNumber: string) => void;
  onNoDot: () => void;
  initialDot?: string;
}

export const OperatingAuthority: React.FC<OperatingAuthorityProps> = ({
  onBack,
  onStart,
  onNoDot,
  initialDot = "",
}) => {
  const [dotNumber, setDotNumber] = useState(initialDot);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dotNumber.trim()) {
      onStart(dotNumber.trim());
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Nav */}
      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
        <button
          onClick={onBack}
          className="flex items-center text-slate-600 hover:text-slate-900 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">
                DOT Operating Authority
              </h1>
              <p className="text-lg sm:text-xl text-slate-600">
                Get a new MC number, reinstate a revoked authority, or add authority types (MC/FF/MX) to your existing USDOT number.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4 max-w-md">
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Enter USDOT Number here"
                    value={dotNumber}
                    onChange={(e) => setDotNumber(e.target.value.replace(/\D/g, "").slice(0, 8))}
                    className="w-full px-6 py-4 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-lg shadow-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!dotNumber.trim()}
                  className="w-full py-4 bg-[#1e5aa0] hover:bg-[#16447a] text-white font-bold rounded-lg shadow-md transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-lg uppercase tracking-wider"
                >
                  Get Started
                </button>
              </form>

              <p className="text-slate-600 mt-6 text-lg">
                If you DO NOT have a USDOT Number, please{" "}
                <button
                  onClick={onNoDot}
                  className="text-[#1e5aa0] font-bold hover:underline"
                >
                  CLICK HERE
                </button>{" "}
                to get started.
              </p>
            </motion.div>
          </div>

          {/* Sidebar Info Box */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white border-2 border-[#1e5aa0] rounded-xl p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                Authority Types:
              </h3>
              <ul className="space-y-6">
                {[
                  {
                    title: "Motor Carrier (MC)",
                    desc: "Common Carrier, Contract Carrier or Broker Authority",
                  },
                  {
                    title: "Mexican Domiciled Authority (MX)",
                    desc: "",
                  },
                  {
                    title: "Freight Forwarder Authority (FF)",
                    desc: "",
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-[#1e5aa0] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 text-lg">
                        {item.title}
                      </span>
                      {item.desc && (
                        <span className="text-slate-500 block text-base mt-1">
                          – {item.desc}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-slate-100 space-y-3 text-sm text-slate-600">
                <p className="font-bold text-slate-900">What you'll need:</p>
                <ul className="space-y-1.5 list-disc pl-5">
                  <li>Active USDOT number (or we register one with it)</li>
                  <li>Authority type(s) – $300 FMCSA fee each</li>
                  <li>Insurance: $750k+ liability (BMC-91) or $75k broker bond (BMC-84)</li>
                  <li>BOC-3 process agent designation</li>
                </ul>
                <p className="text-xs text-slate-500 pt-2">Authority activates ~21 days after filing, once insurance and BOC-3 are on file.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Lower Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-t border-slate-100 pt-10 sm:pt-16"
        >
          <div className="lg:col-span-7 space-y-8">
            <h2 className="text-3xl font-bold text-slate-900">
              What is Operating Authority (MC number)?
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              The term <strong className="text-slate-900">"operating authority"</strong> pertains to the legal permission granted to a motor carrier for operating a commercial motor vehicle throughout the U.S. for the following purposes:
            </p>
            <ul className="space-y-5">
              {[
                "Operating as for-hire carriers (for a fee or compensation).",
                "Transporting passengers or arranging their transport in interstate commerce.",
                "Transporting federally regulated commodities or arranging for their transport in interstate commerce.",
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#f27d26] flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-slate-700 text-lg">{text}</span>
                </li>
              ))}
            </ul>
            <p className="font-bold text-slate-900 text-lg mt-6">
              Companies engaging in the these activities must get an interstate operating authority (MC number) along with a DOT number.
            </p>
          </div>

          <div className="lg:col-span-5 hidden lg:flex justify-center">
            <div className="relative w-full max-w-sm aspect-square">
              {/* Road/Tunnel Graphic matching the image more closely */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="relative w-80 h-80">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    {/* Tunnel Arch */}
                    <path 
                      d="M20 180 Q20 40 100 40 Q180 40 180 180" 
                      fill="none" 
                      stroke="#1e5aa0" 
                      strokeWidth="20" 
                      strokeLinecap="round"
                    />
                    {/* Road */}
                    <path 
                      d="M40 180 L80 100 L120 100 L160 180" 
                      fill="#1e5aa0"
                    />
                    {/* Road Lines */}
                    <line x1="100" y1="100" x2="100" y2="180" stroke="white" strokeWidth="2" strokeDasharray="10,10" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
