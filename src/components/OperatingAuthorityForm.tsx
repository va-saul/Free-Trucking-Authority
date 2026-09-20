import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  Truck, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Building2,
  MapPin,
  User,
  Mail,
  Phone
} from "lucide-react";
import { lookupDOT, CarrierData } from "../services/dotService";

interface OperatingAuthorityFormProps {
  onBack: () => void;
  prefilledDot?: string;
  onComplete: (data: any) => void;
}

export const OperatingAuthorityForm: React.FC<OperatingAuthorityFormProps> = ({
  onBack,
  prefilledDot = "",
  onComplete,
}) => {
  const [dotNumber, setDotNumber] = useState(prefilledDot);
  const [carrierData, setCarrierData] = useState<CarrierData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    authorityTypes: [] as string[],
    ownerFirstName: "",
    ownerLastName: "",
    email: "",
    phone: "",
    confirmed: false
  });

  useEffect(() => {
    if (prefilledDot) {
      handleLookup(prefilledDot);
    }
  }, [prefilledDot]);

  const handleLookup = async (dot: string) => {
    if (!dot) return;
    setIsLoading(true);
    setError("");
    try {
      const data = await lookupDOT(dot);
      setCarrierData(data);
    } catch (err) {
      setError("Could not find carrier data for this DOT number. Please check and try again.");
      setCarrierData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAuthorityType = (type: string) => {
    setFormData(prev => ({
      ...prev,
      authorityTypes: prev.authorityTypes.includes(type)
        ? prev.authorityTypes.filter(t => t !== type)
        : [...prev.authorityTypes, type]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.confirmed) return;
    onComplete({
      ...formData,
      dotNumber,
      carrierData
    });
  };

  const authorityOptions = [
    { id: "mc-common", label: "Motor Carrier (MC) – Common Carrier", price: "$300" },
    { id: "mc-contract", label: "Motor Carrier (MC) – Contract Carrier", price: "$300" },
    { id: "broker", label: "Broker Authority", price: "$300" },
    { id: "mx", label: "Mexican Domiciled Authority (MX)", price: "$300" },
    { id: "ff", label: "Freight Forwarder Authority (FF)", price: "$300" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center text-slate-600 hover:text-slate-900 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
            >
              <div className="bg-[#1e5aa0] p-6 text-white">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <ShieldCheck className="w-8 h-8" />
                  Operating Authority Application
                </h2>
                <p className="text-blue-100 mt-1">Add MC/FF/MX authority to your USDOT profile</p>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-10">
                {/* USDOT Lookup Section */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-sm">1</div>
                    USDOT Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">USDOT Number</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={dotNumber}
                          onChange={(e) => setDotNumber(e.target.value)}
                          className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                          placeholder="Enter USDOT#"
                        />
                        <button
                          type="button"
                          onClick={() => handleLookup(dotNumber)}
                          disabled={isLoading || !dotNumber}
                          className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 transition-colors"
                        >
                          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Lookup"}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Legal Name</label>
                      <input
                        type="text"
                        value={carrierData?.legalName || ""}
                        readOnly
                        className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 outline-none"
                        placeholder="Carrier Name (Auto-filled)"
                      />
                    </div>
                  </div>
                  {error && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
                      <AlertCircle className="w-5 h-5" />
                      {error}
                    </div>
                  )}
                </section>

                {/* Authority Types Section */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-sm">2</div>
                    Select Authority Types
                  </h3>
                  <p className="text-slate-500 text-sm mb-4">Select all that apply to your operation. Each authority type requires a separate filing fee.</p>
                  <div className="grid grid-cols-1 gap-3">
                    {authorityOptions.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => toggleAuthorityType(option.id)}
                        className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left ${
                          formData.authorityTypes.includes(option.id)
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-100 bg-slate-50 hover:border-slate-200"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                            formData.authorityTypes.includes(option.id)
                              ? "bg-blue-500 border-blue-500"
                              : "bg-white border-slate-300"
                          }`}>
                            {formData.authorityTypes.includes(option.id) && <CheckCircle2 className="w-4 h-4 text-white" />}
                          </div>
                          <span className={`font-semibold ${formData.authorityTypes.includes(option.id) ? "text-blue-900" : "text-slate-700"}`}>
                            {option.label}
                          </span>
                        </div>
                        <span className="text-slate-500 font-mono font-bold">{option.price}</span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Contact Information */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-sm">3</div>
                    Owner / Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">First Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={formData.ownerFirstName}
                          onChange={(e) => setFormData({ ...formData, ownerFirstName: e.target.value })}
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Last Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={formData.ownerLastName}
                          onChange={(e) => setFormData({ ...formData, ownerLastName: e.target.value })}
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Confirmation */}
                <section className="pt-6 border-t border-slate-100">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      required
                      checked={formData.confirmed}
                      onChange={(e) => setFormData({ ...formData, confirmed: e.target.checked })}
                      className="mt-1 w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-600 leading-relaxed group-hover:text-slate-900 transition-colors">
                      I certify that I am authorized to file this application on behalf of the carrier and that all information provided is true and correct to the best of my knowledge. I understand that filing for operating authority is a legal process and requires compliance with FMCSA insurance and process agent requirements.
                    </span>
                  </label>
                </section>

                <button
                  type="submit"
                  disabled={!formData.confirmed || formData.authorityTypes.length === 0}
                  className="w-full py-4 bg-[#1e5aa0] hover:bg-[#16447a] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-lg uppercase tracking-wider"
                >
                  Continue to Payment
                </button>
              </form>
            </motion.div>
          </div>

          {/* Sidebar - Carrier Info */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-24"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-600" />
                Carrier Details
              </h3>
              
              {carrierData ? (
                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Legal Name</label>
                    <p className="font-bold text-slate-900 leading-tight mt-1">{carrierData.legalName}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">USDOT#</label>
                      <p className="font-mono font-bold text-blue-600">{carrierData.dotNumber}</p>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Entity Type</label>
                      <p className="font-bold text-slate-700">{carrierData.entityType || "N/A"}</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Principal Address</label>
                    <div className="flex items-start gap-2 mt-1">
                      <MapPin className="w-4 h-4 text-slate-400 mt-1 flex-shrink-0" />
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {carrierData.physicalAddress}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-500">Authority Filings</span>
                      <span className="text-sm font-bold text-slate-900">{formData.authorityTypes.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-slate-900">Total Due</span>
                      <span className="text-2xl font-black text-blue-600">${formData.authorityTypes.length * 300}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 px-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="w-8 h-8 text-slate-300" />
                  </div>
                  <p className="text-slate-500 text-sm">Enter a USDOT number to see carrier details and verify your status.</p>
                </div>
              )}
            </motion.div>

            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Important Note
              </h4>
              <p className="text-sm text-blue-800 leading-relaxed">
                After filing for operating authority, you must also:
                <ul className="list-disc ml-4 mt-2 space-y-1">
                  <li>File a BOC-3 Form (Process Agents)</li>
                  <li>Maintain required Insurance levels</li>
                  <li>Complete the Unified Carrier Registration (UCR)</li>
                </ul>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
