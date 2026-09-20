import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Building2, 
  User, 
  Briefcase, 
  Shield, 
  Truck,
  Info,
  Users,
  Search,
  AlertCircle
} from "lucide-react";
import { lookupDOT } from "../services/dotService";

interface RegistrationFormProps {
  onBack: () => void;
  prefilledDot?: string;
  isMcs150?: boolean;
}

export default function RegistrationForm({ onBack, prefilledDot, isMcs150 }: RegistrationFormProps) {
  const [step, setStep] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [lookupDotNum, setLookupDotNum] = useState(prefilledDot || "");

  const [formData, setFormData] = useState({
    entityType: "",
    operationType: "",
    businessName: "",
    dba: "",
    ein: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
    email: "",
    hasHazmat: false,
    hasPassenger: false,
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const updateData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLookup = async (dotToSearch?: string) => {
    const num = dotToSearch || lookupDotNum;
    if (!num) {
      setSearchError("Enter a USDOT number");
      return;
    }
    setIsSearching(true);
    setSearchError("");
    try {
      const data = await lookupDOT(num);
      
      // Parse address (simple split for demo, usually more complex)
      // Example: "123 MAIN ST, DALLAS, TX 75201"
      const addrParts = data.physicalAddress.split(",");
      const street = addrParts[0]?.trim() || "";
      const city = addrParts[1]?.trim() || "";
      const stateZip = addrParts[2]?.trim() || "";
      const state = stateZip.split(" ")[0] || "";
      const zip = stateZip.split(" ")[1] || "";

      setFormData(prev => ({
        ...prev,
        businessName: data.legalName,
        dba: data.dbaName || "",
        address: street,
        city: city,
        state: state,
        zip: zip,
        phone: data.phone || prev.phone,
        entityType: data.entityType.toLowerCase().includes("corp") ? "corp" : 
                    data.entityType.toLowerCase().includes("llc") ? "llc" : 
                    data.entityType.toLowerCase().includes("sole") ? "sole" : prev.entityType
      }));
      
      // If prefilled, move to step 3 automatically or stay on step 1?
      // Usually if they came from MCS-150, they want to see the prefilled data.
      if (prefilledDot) {
        setStep(3);
      }
    } catch (err: any) {
      setSearchError(err.message || "Carrier not found");
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    if (prefilledDot) {
      handleLookup(prefilledDot);
    }
  }, [prefilledDot]);

  const steps = [
    { id: 1, title: "Entity Type" },
    { id: 2, title: "Operation" },
    { id: 3, title: "Business Info" },
    { id: 4, title: "Review" }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-navy/60 hover:text-navy mb-8 font-bold transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
      </button>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header for MCS-150 */}
        {isMcs150 && (
          <div className="bg-blue-600 p-4 text-center">
            <p className="text-white font-bold text-sm uppercase tracking-widest">
              MCS-150 Biennial Update Mode
            </p>
          </div>
        )}
        {/* Progress Bar */}
        <div className="bg-navy p-6 md:p-10">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 z-0"></div>
            <div 
              className="absolute top-1/2 left-0 h-0.5 bg-amber -translate-y-1/2 z-0 transition-all duration-500"
              style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
            ></div>
            
            {steps.map((s) => (
              <div key={s.id} className="relative z-10 flex flex-col items-center">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    step >= s.id ? "bg-amber text-navy" : "bg-white/10 text-white/40"
                  }`}
                >
                  {step > s.id ? <Check className="w-6 h-6" /> : s.id}
                </div>
                <span className={`mt-2 text-xs font-bold uppercase tracking-wider hidden md:block ${
                  step >= s.id ? "text-white" : "text-white/40"
                }`}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 md:p-10">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-navy">Select Your Entity Type</h2>
                  <p className="text-gray-500">How is your business legally structured?</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { id: "sole", title: "Sole Proprietor", icon: <User className="w-6 h-6" /> },
                    { id: "corp", title: "Corporation", icon: <Building2 className="w-6 h-6" /> },
                    { id: "llc", title: "LLC", icon: <Shield className="w-6 h-6" /> },
                    { id: "partnership", title: "Partnership", icon: <Briefcase className="w-6 h-6" /> }
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => updateData("entityType", type.id)}
                      className={`flex items-center p-6 rounded-2xl border-2 transition-all text-left ${
                        formData.entityType === type.id 
                          ? "border-amber bg-amber/5 ring-4 ring-amber/10" 
                          : "border-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <div className={`p-3 rounded-xl mr-4 ${formData.entityType === type.id ? "bg-amber text-navy" : "bg-gray-100 text-gray-400"}`}>
                        {type.icon}
                      </div>
                      <div>
                        <p className="font-bold text-navy">{type.title}</p>
                        <p className="text-sm text-gray-500">Select this if you are a {type.title.toLowerCase()}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-navy">Operation Details</h2>
                  <p className="text-gray-500">Tell us about your trucking operations.</p>
                </div>
                
                <div className="space-y-4">
                  <label className="block font-bold text-navy">Operation Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => updateData("operationType", "interstate")}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        formData.operationType === "interstate" ? "border-amber bg-amber/5" : "border-gray-100"
                      }`}
                    >
                      <p className="font-bold">Interstate</p>
                      <p className="text-xs text-gray-500">Operating across state lines</p>
                    </button>
                    <button
                      onClick={() => updateData("operationType", "intrastate")}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        formData.operationType === "intrastate" ? "border-amber bg-amber/5" : "border-gray-100"
                      }`}
                    >
                      <p className="font-bold">Intrastate</p>
                      <p className="text-xs text-gray-500">Operating within one state only</p>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Truck className="w-5 h-5 text-navy" />
                      <span className="font-bold text-navy">Hazardous Materials?</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={formData.hasHazmat}
                      onChange={(e) => updateData("hasHazmat", e.target.checked)}
                      className="w-6 h-6 accent-amber"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-navy" />
                      <span className="font-bold text-navy">Passenger Carrier?</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={formData.hasPassenger}
                      onChange={(e) => updateData("hasPassenger", e.target.checked)}
                      className="w-6 h-6 accent-amber"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-navy">Business Information</h2>
                  <p className="text-gray-500">Enter your legal business details or auto-fill from USDOT.</p>
                </div>

                {/* DOT Lookup for Auto-fill */}
                <div className="bg-amber/5 p-6 rounded-2xl border border-amber/10 mb-8">
                  <label className="block text-xs font-bold text-navy uppercase tracking-widest mb-2">Already have a USDOT#? (Auto-fill)</label>
                  <div className="flex space-x-2">
                    <div className="relative flex-1">
                      <input 
                        type="text"
                        value={lookupDotNum}
                        onChange={(e) => setLookupDotNum(e.target.value)}
                        placeholder="Enter USDOT Number"
                        className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                      />
                      {isSearching && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <div className="w-4 h-4 border-2 border-amber border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                    <button 
                      onClick={handleLookup}
                      disabled={isSearching}
                      className="bg-navy text-white px-6 rounded-xl font-bold hover:bg-navy/90 transition-all flex items-center space-x-2 disabled:opacity-50"
                    >
                      <Search className="w-4 h-4" />
                      <span className="hidden sm:inline">Lookup</span>
                    </button>
                  </div>
                  {searchError && (
                    <p className="text-red-500 text-xs mt-2 flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" /> {searchError}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">Legal Business Name</label>
                    <input 
                      type="text" 
                      value={formData.businessName}
                      onChange={(e) => updateData("businessName", e.target.value)}
                      placeholder="e.g. John Doe Trucking LLC"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">DBA (Doing Business As)</label>
                    <input 
                      type="text" 
                      value={formData.dba}
                      onChange={(e) => updateData("dba", e.target.value)}
                      placeholder="Optional"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">EIN or SSN</label>
                    <input 
                      type="text" 
                      value={formData.ein}
                      onChange={(e) => updateData("ein", e.target.value)}
                      placeholder="XX-XXXXXXX"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">Business Phone</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => updateData("phone", e.target.value)}
                      placeholder="(555) 000-0000"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-navy">Business Address</label>
                    <input 
                      type="text" 
                      value={formData.address}
                      onChange={(e) => updateData("address", e.target.value)}
                      placeholder="Street Address"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy">City</label>
                    <input 
                      type="text" 
                      value={formData.city}
                      onChange={(e) => updateData("city", e.target.value)}
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy">State</label>
                      <input 
                        type="text" 
                        value={formData.state}
                        onChange={(e) => updateData("state", e.target.value)}
                        placeholder="TX"
                        className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy">Zip</label>
                      <input 
                        type="text" 
                        value={formData.zip}
                        onChange={(e) => updateData("zip", e.target.value)}
                        className="w-full p-3 rounded-xl border border-gray-200 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-navy">Review Your Application</h2>
                  <p className="text-gray-500">Please verify all information is correct.</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Entity Type</span>
                    <span className="font-bold text-navy uppercase">{formData.entityType}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Operation</span>
                    <span className="font-bold text-navy uppercase">{formData.operationType}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Business Name</span>
                    <span className="font-bold text-navy">{formData.businessName || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">EIN/SSN</span>
                    <span className="font-bold text-navy">{formData.ein || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Hazmat / Passenger</span>
                    <span className="font-bold text-navy">
                      {formData.hasHazmat ? "Yes" : "No"} / {formData.hasPassenger ? "Yes" : "No"}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-amber/10 rounded-xl flex items-start space-x-3">
                  <Info className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-navy/80">
                    By submitting, you authorize Free Trucking Authority to act as your third-party filing agent. Official filing fees will be calculated in the next step.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-10 flex justify-between pt-6 border-t border-gray-100">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                step === 1 ? "opacity-0 pointer-events-none" : "text-navy hover:bg-gray-100"
              }`}
            >
              Back
            </button>
            <button
              onClick={step === 4 ? () => alert("Application Submitted!") : nextStep}
              className="bg-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-navy/90 transition-all flex items-center space-x-2"
            >
              <span>{step === 4 ? "Submit Application" : "Continue"}</span>
              {step !== 4 && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
