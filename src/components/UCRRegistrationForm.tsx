import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Truck, 
  User, 
  Building2, 
  CreditCard,
  Search,
  AlertCircle,
  HelpCircle,
  Mail,
  Phone,
  Check
} from "lucide-react";

interface UCRRegistrationFormProps {
  onBack: () => void;
}

type Step = 1 | 2 | 3 | 4;

import { lookupCarrier, CarrierData } from "../services/dotService";

export default function UCRRegistrationForm({ onBack }: UCRRegistrationFormProps) {
  const [step, setStep] = useState<Step>(1);
  const [carrierData, setCarrierData] = useState<CarrierData | null>(null);
  const [formData, setFormData] = useState({
    usdotNumber: "",
    registrationYear: "2026",
    representativeName: "",
    email: "",
    phone: "",
    isAuthorized: false,
    fleetSize: "0-2",
  });

  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  const [searchType, setSearchType] = useState<"dot" | "mc">("dot");
  const [identifier, setIdentifier] = useState("");

  const handleSearch = async () => {
    if (!identifier) {
      setSearchError(`Please enter a ${searchType.toUpperCase()} number`);
      return;
    }
    
    setIsSearching(true);
    setSearchError("");
    
    try {
      const data = await lookupCarrier(identifier, searchType);
      setCarrierData(data);
      setFormData(prev => ({ ...prev, usdotNumber: data.usdotNumber }));
      setStep(2);
    } catch (error: any) {
      console.error("Lookup error:", error);
      setSearchError(error.message || "Failed to find carrier data. Please check the number.");
    } finally {
      setIsSearching(false);
    }
  };

  const nextStep = () => setStep(prev => (prev < 4 ? (prev + 1) as Step : prev));
  const prevStep = () => setStep(prev => (prev > 1 ? (prev - 1) as Step : prev));

  const tiers = [
    { label: "0 - 2 Vehicles", value: "0-2" },
    { label: "3 - 5 Vehicles", value: "3-5" },
    { label: "6 - 20 Vehicles", value: "6-20" },
    { label: "21 - 100 Vehicles", value: "21-100" },
    { label: "101 - 1000 Vehicles", value: "101-1000" },
    { label: "1001+ Vehicles", value: "1001+" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-navy">UCR Registration</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar - Only show if we have carrier data */}
        {carrierData && step > 1 && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-80 shrink-0"
          >
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-xl font-bold text-navy">USDOT#: {carrierData.usdotNumber}</h3>
              </div>
              
              <div className="space-y-2 text-[13px]">
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">Entity Type: </span>
                  <span className="text-gray-600">{carrierData.entityType}</span>
                </div>
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">MC/MX/FF Number(s): </span>
                  <span className="text-gray-600">{carrierData.mcNumber}</span>
                </div>
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">Legal Name: </span>
                  <span className="text-gray-600">{carrierData.legalName}</span>
                </div>
                {carrierData.dbaName && (
                  <div className="flex flex-wrap">
                    <span className="font-bold text-navy mr-1">DBA Name: </span>
                    <span className="text-gray-600">{carrierData.dbaName}</span>
                  </div>
                )}
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">Physical Address: </span>
                  <span className="text-gray-600">{carrierData.physicalAddress}</span>
                </div>
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">Mailing Address: </span>
                  <span className="text-gray-600">{carrierData.mailingAddress}</span>
                </div>
                {carrierData.phone && (
                  <div className="flex flex-wrap">
                    <span className="font-bold text-navy mr-1">Phone: </span>
                    <span className="text-gray-600">{carrierData.phone}</span>
                  </div>
                )}
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">Power Units: </span>
                  <span className="text-gray-600">{carrierData.powerUnits}</span>
                </div>
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">MCS-150 Last Update: </span>
                  <span className="text-gray-600">{carrierData.mcs150LastUpdate}</span>
                </div>
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">OOS: </span>
                  <span className="text-gray-600">{carrierData.oos === "NONE" ? "" : carrierData.oos}</span>
                </div>
                <div className="flex flex-wrap">
                  <span className="font-bold text-navy mr-1">Mileage (Year): </span>
                  <span className="text-gray-600">{carrierData.mileage}</span>
                </div>
              </div>

              <button className="mt-6 w-full flex items-center justify-center text-sky-600 font-bold hover:underline text-sm">
                Update MCS-150 <HelpCircle className="w-4 h-4 ml-1 fill-sky-600 text-white" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 w-full">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-navy/5"
              >
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-amber/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-amber" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy">Carrier Lookup</h2>
                  <p className="text-gray-500 mt-2">Enter your USDOT or MC number to begin your UCR registration.</p>
                </div>

                <div className="space-y-6">
                  <div className="flex p-1 bg-gray-100 rounded-xl">
                    <button 
                      onClick={() => setSearchType("dot")}
                      className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${searchType === "dot" ? "bg-white text-navy shadow-sm" : "text-gray-500"}`}
                    >
                      USDOT #
                    </button>
                    <button 
                      onClick={() => setSearchType("mc")}
                      className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${searchType === "mc" ? "bg-white text-navy shadow-sm" : "text-gray-500"}`}
                    >
                      MC #
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy uppercase tracking-widest mb-2">{searchType === "dot" ? "USDOT Number" : "MC Number"}</label>
                    <div className="relative">
                      <input 
                        type="text"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        placeholder={searchType === "dot" ? "e.g. 3225684" : "e.g. 123456"}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 px-5 focus:ring-2 focus:ring-amber focus:border-transparent outline-none transition-all text-lg font-bold"
                      />
                      {isSearching && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          <div className="w-5 h-5 border-2 border-amber border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                    {searchError && (
                      <p className="text-red-500 text-xs mt-2 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1" /> {searchError}
                      </p>
                    )}
                  </div>

                  <button 
                    onClick={handleSearch}
                    disabled={isSearching}
                    className="w-full bg-navy text-white font-black py-4 rounded-xl hover:bg-navy/90 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    <span>{isSearching ? "Searching..." : "CONTINUE"}</span>
                    {!isSearching && <ArrowRight className="w-5 h-5" />}
                  </button>

                  <div className="bg-amber/5 p-4 rounded-xl border border-amber/10 text-[11px] text-navy/60 leading-relaxed">
                    <strong>Note:</strong> If you don't have a USDOT number yet, you must apply for one first. 
                    <button className="text-amber font-bold ml-1 hover:underline">Get a DOT Number</button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-navy/5 overflow-hidden"
              >
                {/* Progress Bar */}
                <div className="h-3 bg-gray-100 w-full p-1">
                  <div className="h-full bg-gray-300 rounded-full w-1/4" />
                </div>

                <div className="p-8">
                  <h2 className="text-xl font-bold text-navy mb-6">Confirm Your Official Representative</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Registration Year *</label>
                      <select 
                        value={formData.registrationYear}
                        onChange={(e) => setFormData({...formData, registrationYear: e.target.value})}
                        className="w-full sm:w-64 bg-white border border-gray-300 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                      >
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Who is creating this registration? *</label>
                      <input 
                        type="text"
                        value={formData.representativeName}
                        onChange={(e) => setFormData({...formData, representativeName: e.target.value})}
                        placeholder="First and Last Name"
                        className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email: *</label>
                        <div className="relative">
                          <input 
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="Enter Email Address"
                            className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <Mail className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone: *</label>
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center space-x-1 border-r border-gray-300 pr-2">
                            <span className="text-lg">🇺🇸</span>
                            <span className="text-gray-400">▾</span>
                          </div>
                          <input 
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder="Enter Phone Number"
                            className="w-full bg-white border border-gray-300 rounded-lg py-3 pl-16 pr-4 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 pt-2">
                      <div className="flex items-center h-5">
                        <input
                          id="authorize"
                          type="checkbox"
                          checked={formData.isAuthorized}
                          onChange={(e) => setFormData({...formData, isAuthorized: e.target.checked})}
                          className="w-5 h-5 text-sky-600 border-gray-300 rounded focus:ring-sky-500 cursor-pointer"
                        />
                      </div>
                      <label htmlFor="authorize" className="text-sm text-gray-600 cursor-pointer select-none">
                        I certify that I have been given proper authorization to perform or modify this UCR registration.
                      </label>
                    </div>

                    <div className="pt-4">
                      <button 
                        onClick={nextStep}
                        disabled={!formData.isAuthorized || !formData.representativeName || !formData.email || !formData.phone}
                        className="bg-sky-600 text-white font-bold py-3.5 px-12 rounded-full hover:bg-sky-700 transition-all shadow-lg shadow-sky-200 disabled:opacity-50 disabled:shadow-none"
                      >
                        NEXT
                      </button>
                    </div>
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
                className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-navy/5 overflow-hidden"
              >
                {/* Progress Bar */}
                <div className="h-2 bg-gray-100 w-full">
                  <div className="h-full bg-gray-200 w-2/4" />
                </div>

                <div className="p-8">
                  <h2 className="text-xl font-bold text-navy mb-2 flex items-center">
                    <Truck className="w-6 h-6 mr-2 text-amber" />
                    Fleet Size
                  </h2>
                  <p className="text-gray-500 text-sm mb-8">Select the total number of commercial motor vehicles in your fleet.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {tiers.map((tier) => (
                      <button
                        key={tier.value}
                        onClick={() => setFormData({...formData, fleetSize: tier.value})}
                        className={`p-4 rounded-2xl border-2 text-left transition-all ${
                          formData.fleetSize === tier.value 
                          ? "border-sky-500 bg-sky-50 ring-2 ring-sky-100" 
                          : "border-gray-100 bg-gray-50 hover:border-gray-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`font-bold ${formData.fleetSize === tier.value ? "text-navy" : "text-gray-600"}`}>
                            {tier.label}
                          </span>
                          {formData.fleetSize === tier.value && <div className="w-5 h-5 bg-sky-500 rounded-full flex items-center justify-center"><Check className="w-3 h-3 text-white" /></div>}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-8">
                    <button 
                      onClick={nextStep}
                      className="bg-sky-600 text-white font-bold py-3.5 px-12 rounded-full hover:bg-sky-700 transition-all shadow-lg shadow-sky-200"
                    >
                      NEXT
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-navy/5 overflow-hidden"
              >
                {/* Progress Bar */}
                <div className="h-2 bg-gray-100 w-full">
                  <div className="h-full bg-sky-500 w-full" />
                </div>

                <div className="p-8">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CreditCard className="w-8 h-8 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-navy">Finalize Registration</h2>
                    <p className="text-gray-500 mt-2">Review your details and complete the filing fee payment.</p>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-6 space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">USDOT Number:</span>
                      <span className="font-bold text-navy">{carrierData?.usdotNumber}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Carrier:</span>
                      <span className="font-bold text-navy">{carrierData?.legalName}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Fleet Size:</span>
                      <span className="font-bold text-navy">{formData.fleetSize} Vehicles</span>
                    </div>
                    <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                      <span className="font-bold text-navy">Total Filing Fee:</span>
                      <span className="text-2xl font-black text-navy">$149.00</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <button 
                      className="w-full bg-sky-600 text-white font-black py-4 rounded-xl hover:bg-sky-700 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-sky-200"
                    >
                      <CreditCard className="w-5 h-5" />
                      <span>PAY & FILE NOW</span>
                    </button>
                    <p className="text-[10px] text-center text-gray-400">
                      By clicking "Pay & File Now", you agree to our Terms of Service and authorize us to file your UCR registration with the FMCSA.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
