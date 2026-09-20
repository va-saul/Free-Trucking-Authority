import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ShieldCheck, Info, AlertCircle } from "lucide-react";

interface CANumberRegistrationProps {
  onBack: () => void;
  onNext: (data: any) => void;
}

export default function CANumberRegistration({ onBack, onNext }: CANumberRegistrationProps) {
  const [mode, setMode] = useState<"NEW" | "UPDATE">("NEW");
  const [formData, setFormData] = useState({
    registrantName: "",
    email: "",
    phone: "",
    caNumber: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext({ ...formData, mode });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-navy/60 hover:text-navy mb-8 font-bold transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </button>

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-navy mb-4">CA Number Registration</h1>
        <div className="w-20 h-1 bg-amber mx-auto"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Warning Banner */}
        <div className="bg-gray-50 p-8 border-b border-gray-100 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-navy mb-2">
              US DOT# Is Required To Obtain A CA #.
            </h2>
            <p className="text-navy/70">
              If You Do Not Have US DOT # Please Visit The <span className="text-[#0088cc] font-bold cursor-pointer hover:underline">USDOT Registration</span> Page First.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-12">
          {/* Disclaimer */}
          <div className="mb-10 p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-start space-x-4">
            <Info className="w-6 h-6 text-navy/40 flex-shrink-0 mt-1" />
            <p className="text-xs text-gray-500 leading-relaxed">
              Driver license numbers, Social Security Numbers (SSN), California corporation numbers, and Federal Employer Identification Numbers (EIN) are used to prevent misidentification with other persons or organizations with similar names. In the case of an organization which is a "motor carrier of property" as defined in Vehicle Code (VC) Section 34601, some of the information supplied on this profile will be shared with the Department of Motor Vehicles (DMV). The California Highway Patrol (CHP) is prohibited from issuing more than one CA number to a person, regardless of how many "Doing Business As" names the person may have.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-navy border-b border-gray-100 pb-2">CA Number Application</h3>
              <p className="text-sm text-gray-500">
                Select NEW or if your company already has a CA number issued by the CHP and this Motor Carrier Profile is submitted to update your organization's information, select UPDATE and enter your CA number below.
              </p>

              {/* Mode Toggle */}
              <div className="space-y-3">
                <label className="block text-sm font-bold text-navy">
                  Select New or Update: <span className="text-red-500">*</span>
                </label>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setMode("NEW")}
                    className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all ${
                      mode === "NEW" 
                        ? "bg-[#00a0cc] text-white shadow-lg shadow-[#00a0cc]/20" 
                        : "bg-white border-2 border-gray-200 text-gray-400 hover:border-[#00a0cc]/30"
                    }`}
                  >
                    NEW
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("UPDATE")}
                    className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all ${
                      mode === "UPDATE" 
                        ? "bg-[#00a0cc] text-white shadow-lg shadow-[#00a0cc]/20" 
                        : "bg-white border-2 border-gray-200 text-gray-400 hover:border-[#00a0cc]/30"
                    }`}
                  >
                    UPDATE
                  </button>
                </div>
              </div>

              {mode === "UPDATE" && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-2"
                >
                  <label className="block text-sm font-bold text-navy">
                    Existing CA Number: <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="caNumber"
                    required
                    value={formData.caNumber}
                    onChange={handleInputChange}
                    placeholder="Enter CA Number"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00a0cc] focus:border-transparent outline-none transition-all"
                  />
                </motion.div>
              )}

              {/* Registrant Name */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-navy">
                  Who is creating the registration? <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="registrantName"
                  required
                  value={formData.registrantName}
                  onChange={handleInputChange}
                  placeholder="First and Last Name"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00a0cc] focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-navy">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00a0cc] focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-navy">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00a0cc] focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 bg-[#1e5aa0] text-white font-black py-4 px-8 rounded-full hover:bg-[#1e5aa0]/90 transition-all shadow-lg shadow-[#1e5aa0]/20 flex items-center justify-center space-x-2"
              >
                <span>Next</span>
              </button>
              <button
                type="button"
                className="flex-1 bg-white border-2 border-[#1e5aa0] text-[#1e5aa0] font-black py-4 px-8 rounded-full hover:bg-gray-50 transition-all flex items-center justify-center"
              >
                Save
              </button>
            </div>
          </form>
        </div>

        {/* Footer Info */}
        <div className="bg-gray-50 p-6 border-t border-gray-100 flex items-center justify-center space-x-6">
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span>Secure SSL Encryption</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <AlertCircle className="w-4 h-4 text-amber" />
            <span>FMCSA Compliance Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
