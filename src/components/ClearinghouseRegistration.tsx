import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  UserCheck, 
  Contact, 
  ClipboardX,
  Check
} from "lucide-react";

interface ClearinghouseRegistrationProps {
  onBack: () => void;
  onNext: (service: string) => void;
}

type ServiceType = "registration" | "query" | "violation";

export default function ClearinghouseRegistration({ onBack, onNext }: ClearinghouseRegistrationProps) {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);

  const services = [
    {
      id: "registration" as ServiceType,
      title: "Registration",
      icon: <UserCheck className="w-10 h-10" />,
    },
    {
      id: "query" as ServiceType,
      title: "Driver Query Check",
      icon: <Contact className="w-10 h-10" />,
    },
    {
      id: "violation" as ServiceType,
      title: "Violation Reporting",
      icon: <ClipboardX className="w-10 h-10" />,
    },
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
        <h1 className="text-3xl md:text-4xl font-black text-navy mb-4">Clearinghouse Registration</h1>
        <div className="w-20 h-1.5 bg-amber mx-auto"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
        <div className="mb-10">
          <label className="block text-sm font-bold text-gray-700 mb-6">
            Clearinghouse Service: <span className="text-red-500">*</span>
          </label>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service.id)}
                className={`relative flex flex-col items-center justify-center p-8 rounded-2xl border-2 transition-all group ${
                  selectedService === service.id 
                    ? "border-amber bg-amber/5 shadow-lg shadow-amber/10" 
                    : "border-gray-100 bg-gray-50 hover:border-gray-200 hover:bg-gray-100"
                }`}
              >
                <div className={`mb-4 transition-colors ${
                  selectedService === service.id ? "text-blue-600" : "text-navy/40 group-hover:text-navy/60"
                }`}>
                  {service.icon}
                </div>
                <span className={`font-bold text-sm text-center ${
                  selectedService === service.id ? "text-navy" : "text-navy/60"
                }`}>
                  {service.title}
                </span>
                
                <div className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedService === service.id 
                    ? "border-blue-600 bg-blue-600" 
                    : "border-gray-300 bg-white"
                }`}>
                  {selectedService === service.id && <Check className="w-4 h-4 text-white" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-start">
          <button
            disabled={!selectedService}
            onClick={() => selectedService && onNext(selectedService)}
            className={`py-4 px-12 rounded-xl font-black text-lg transition-all shadow-lg ${
              selectedService 
                ? "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200 transform hover:scale-105" 
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Next
          </button>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-500 text-sm italic">
        <p>Need help? Contact our compliance specialists at 800-555-0199</p>
      </div>
    </div>
  );
}
