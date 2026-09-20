import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Search, 
  AlertCircle,
  User,
  Mail,
  Phone,
  Info
} from "lucide-react";
import { lookupDOT } from "../services/dotService";

interface BOC3FormProps {
  onBack: () => void;
  onComplete: (data: any) => void;
  prefilledDot?: string;
}

export default function BOC3Form({ onBack, onComplete, prefilledDot }: BOC3FormProps) {
  const [dotNumber, setDotNumber] = useState(prefilledDot || "");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [carrierData, setCarrierData] = useState<any>(null);
  const [confirmed, setConfirmed] = useState(false);

  const [formData, setFormData] = useState({
    ownerFirstName: "",
    ownerLastName: "",
    email: "",
    phone: "",
  });

  const handleLookup = async (dotToSearch?: string) => {
    const num = dotToSearch || dotNumber;
    if (!num) {
      setSearchError("Enter a USDOT number");
      return;
    }
    setIsSearching(true);
    setSearchError("");
    try {
      const data = await lookupDOT(num);
      setCarrierData(data);
    } catch (err: any) {
      setSearchError(err.message || "Carrier not found");
      setCarrierData(null);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    if (prefilledDot) {
      handleLookup(prefilledDot);
    }
  }, [prefilledDot]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!confirmed) {
      alert("Please confirm the information is correct.");
      return;
    }
    onComplete({ ...formData, dotNumber, carrierData });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Blue Header Bar */}
      <div className="bg-white border-b border-gray-100 py-4 mb-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center">
          <button 
            onClick={onBack}
            className="flex items-center text-navy/60 hover:text-navy font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </button>
          <h1 className="flex-1 text-center text-2xl font-black text-navy uppercase tracking-tight">
            BOC-3 Form
          </h1>
          <div className="w-20"></div> {/* Spacer for centering */}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar - Carrier Info */}
          <div className="lg:col-span-3">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-center border-b border-gray-100 pb-4 mb-6">
                <h2 className="text-xl font-black text-navy uppercase">Carrier Info</h2>
                {carrierData && (
                  <p className="text-lg font-bold text-navy mt-1">USDOT#: {carrierData.usdotNumber}</p>
                )}
              </div>

            {carrierData ? (
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">Entity Type</p>
                  <p className="font-bold text-navy">{carrierData.entityType || "CARRIER"}</p>
                </div>
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">MC/MX/FF Number(s)</p>
                  <p className="font-bold text-navy">{carrierData.mcNumber || "N/A"}</p>
                </div>
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">Legal Name</p>
                  <p className="font-bold text-navy">{carrierData.legalName}</p>
                </div>
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">Physical Address</p>
                  <p className="font-bold text-navy">{carrierData.physicalAddress}</p>
                </div>
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">Mailing Address</p>
                  <p className="font-bold text-navy">{carrierData.mailingAddress || carrierData.physicalAddress}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">Power Units</p>
                    <p className="font-bold text-navy">{carrierData.powerUnits || "0"}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">MCS-150 Last Update</p>
                    <p className="font-bold text-navy">{carrierData.mcs150LastUpdate || "N/A"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">OOS</p>
                    <p className="font-bold text-navy">{carrierData.oos || "None"}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">Mileage</p>
                    <p className="font-bold text-navy">{carrierData.mileage || "0"}</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-100 mt-6">
                  <button className="text-blue-600 font-bold flex items-center hover:underline text-sm">
                    Update MCS-150 <HelpCircle className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-300" />
                </div>
                <p className="text-gray-400 text-sm">Enter USDOT# to see carrier info</p>
              </div>
            )}
          </div>
        </div>

        {/* Main Form */}
        <div className="lg:col-span-9">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* USDOT Lookup */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy uppercase tracking-wider">USDOT#</label>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <input 
                      type="text"
                      value={dotNumber}
                      onChange={(e) => setDotNumber(e.target.value)}
                      placeholder="Enter USDOT Number"
                      className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-amber outline-none transition-all font-bold"
                    />
                    {isSearching && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        <div className="w-5 h-5 border-2 border-amber border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    )}
                  </div>
                  <button 
                    type="button"
                    onClick={handleLookup}
                    disabled={isSearching}
                    className="bg-navy text-white px-8 rounded-xl font-bold hover:bg-navy/90 transition-all flex items-center space-x-2 disabled:opacity-50"
                  >
                    <Search className="w-5 h-5" />
                    <span>Lookup</span>
                  </button>
                </div>
                {searchError && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" /> {searchError}
                  </p>
                )}
              </div>

              {/* Legal Name (Read-only after lookup) */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy uppercase tracking-wider">Legal Name</label>
                <input 
                  type="text" 
                  value={carrierData?.legalName || ""}
                  readOnly
                  placeholder="Legal Name will appear here"
                  className="w-full p-4 rounded-xl border-2 border-gray-50 bg-gray-50 text-gray-500 font-bold outline-none"
                />
              </div>

              {/* Owner Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy uppercase tracking-wider">Owner First Name *</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      required
                      value={formData.ownerFirstName}
                      onChange={(e) => setFormData({...formData, ownerFirstName: e.target.value})}
                      placeholder="First Name"
                      className="w-full p-4 pl-12 rounded-xl border-2 border-gray-100 focus:border-amber outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy uppercase tracking-wider">Owner Last Name *</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      required
                      value={formData.ownerLastName}
                      onChange={(e) => setFormData({...formData, ownerLastName: e.target.value})}
                      placeholder="Last Name"
                      className="w-full p-4 pl-12 rounded-xl border-2 border-gray-100 focus:border-amber outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="Email Address"
                      className="w-full p-4 pl-12 rounded-xl border-2 border-gray-100 focus:border-amber outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy uppercase tracking-wider">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="Phone Number"
                      className="w-full p-4 pl-12 rounded-xl border-2 border-gray-100 focus:border-amber outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Confirmation */}
              <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl">
                <input 
                  type="checkbox" 
                  id="confirm"
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-blue-600"
                />
                <label htmlFor="confirm" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
                  By checking this box, you confirm that you have checked that the information above is correct.
                </label>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-12 rounded-xl transition-all shadow-lg shadow-blue-200 uppercase tracking-widest"
              >
                Next
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}

function HelpCircle({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
