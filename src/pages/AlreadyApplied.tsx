import { motion } from "motion/react";
import {
  ArrowRight,
  CalendarCheck,
  FileCheck2,
  PhoneCall,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BRAND, type View } from "../brand";
import CarrierLookup from "../components/CarrierLookup";
import InquiryForm from "../components/InquiryForm";

/**
 * "Already Applied" page (Handbook Steps 26 + 28).
 *
 * Routes visitors who already applied to readiness help: a free FMCSA record
 * check plus the list of what's typically still needed after the application
 * goes in. The inquiry form at the bottom pre-selects an "already applied"
 * business stage.
 */
export default function AlreadyApplied({
  onNavigate,
}: {
  onNavigate: (view: View) => void;
}) {
  const readiness = [
    {
      icon: FileCheck2,
      title: "BOC-3 on file",
      text: "Interstate operating authority isn't activated until a BOC-3 process agent designation is on file. If you applied without one, this is usually the first gap.",
    },
    {
      icon: ShieldCheck,
      title: "Insurance filings active",
      text: "For-hire authority requires your insurance filings to be in place before activation. Your consultant can check what FMCSA shows on your record.",
    },
    {
      icon: CalendarCheck,
      title: "Recurring deadlines tracked",
      text: "UCR registration each year, MCS-150 every two years, IFTA renewals, Form 2290 for heavy vehicles — the deadlines that come due after you're active.",
    },
    {
      icon: Truck,
      title: "New entrant audit ahead",
      text: "New carriers typically face a safety audit within the first 12 months. Driver files, maintenance records and hours-of-service logs are the usual focus — the compliance lessons in the University cover how to be ready.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <p className="text-amber font-bold text-sm uppercase tracking-widest mb-3">
          Already Applied
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-navy mb-6 leading-tight">
          Your application is in. Now what?
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          The paperwork between "applied" and "actively hauling" trips up a lot of
          new carriers. Start with a free readiness check, then let a{" "}
          {BRAND.parent} representative walk you through anything that's missing.
        </p>
      </div>

      {/* Readiness check */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16">
        <CarrierLookup />
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-navy mb-2">
            What we typically check next
          </h2>
          {readiness.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-5 flex items-start space-x-4"
            >
              <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="font-bold text-navy mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Inquiry */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-navy mb-4">
            Have us check it with you
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Tell us where your application stands and a {BRAND.parent}{" "}
            representative will review your record with you and quote exactly what —
            if anything — still needs to be filed. Government fees are separate, and
            you'll never be sold a service you don't need.
          </p>
          <a
            href={`tel:${BRAND.phoneTel}`}
            className="inline-flex items-center space-x-2 bg-navy text-white font-bold py-3 px-6 rounded-xl hover:bg-navy/90 transition-all"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {BRAND.phoneDisplay}</span>
          </a>
          <p className="text-xs text-gray-500 mt-3">
            {BRAND.hours} · or keep browsing the{" "}
            <button
              onClick={() => onNavigate("university")}
              className="text-amber font-bold hover:underline"
            >
              lesson library
            </button>
          </p>
        </div>
        <div className="lg:col-span-3">
          <InquiryForm
            heading="Readiness Help Request"
            defaultStage="Application in progress"
            onOpenPrivacy={() => onNavigate("privacy")}
          />
        </div>
      </div>

      <div className="mt-12 text-center">
        <button
          onClick={() => onNavigate("setup")}
          className="text-amber font-bold inline-flex items-center hover:underline"
        >
          Haven't applied yet? See Free Authority Setup{" "}
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );
}
