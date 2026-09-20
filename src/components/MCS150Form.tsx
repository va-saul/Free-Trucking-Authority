import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface MCS150FormProps {
  onBack: () => void;
  onStartRegistration: (dotNumber: string) => void;
  onNoDot: () => void;
}

export default function MCS150Form({ onBack, onStartRegistration, onNoDot }: MCS150FormProps) {
  const [dotNumber, setDotNumber] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onStartRegistration(dotNumber);
  };

  const reasons = [
    "Biennial (every 2 years) Update",
    "Changed your business address",
    "Changed your company name",
    "Changed your operating authority",
    "Reapplication (after revocation of new entrant)",
    "Reactivate USDOT",
    "Become a hazardous materials carrier",
    "Added to or reduced the number of vehicles or drivers in your fleet",
    "Notify FMCSA that the company is no longer operating"
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-navy/60 hover:text-navy mb-8 font-bold transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </button>

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-navy mb-4 uppercase tracking-tight">
          MCS-150 – BIENNIAL UPDATE
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-sm">
          MCS 150 form is mandatory required by the <strong>FMCSA</strong> for obtaining or renewing your <strong>USDOT Number</strong>. 
          Every motor carrier is required to update their details with FMCSA every two years or if there is any changes. 
          <strong>Update, Reactivate or Deactivate your DOT Number.</strong>
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-2xl shadow-xl border border-blue-100 ring-4 ring-blue-50"
        >
          <form onSubmit={handleSubmit} className="space-y-6 text-center">
            <h2 className="text-xl font-bold text-navy">Enter USDOT Number To Start</h2>
            
            <div className="relative">
              <input
                type="number"
                value={dotNumber}
                onChange={(e) => setDotNumber(e.target.value)}
                placeholder="Enter USDOT Number here"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-amber focus:ring-0 transition-all text-center text-lg font-bold"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-blue-200 uppercase tracking-wider"
            >
              GET STARTED
            </button>
          </form>
        </motion.div>
        
        <p className="text-center mt-6 text-xs text-gray-500">
          If you DO NOT have a USDOT Number, please <button onClick={onNoDot} className="text-blue-600 font-bold hover:underline">CLICK HERE</button> to get started.
        </p>
      </div>

      <div className="space-y-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-navy mb-2">When should you file a MCS 150 Update?</h3>
          <p className="text-gray-500 text-sm">
            The FMCSA mandates an <strong>MCS 150</strong> update, also known as the <strong>Biennial Update</strong>, every two years at least for acquiring and keeping your USDOT number. You also need to file <span className="text-blue-600 underline cursor-pointer">MCS-150</span> if you make any changes:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {reasons.map((reason, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="mt-1 bg-blue-50 p-0.5 rounded border border-blue-200">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-sm text-gray-700 font-medium">{reason}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
