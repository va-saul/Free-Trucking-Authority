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
import { ALREADY_APPLIED_SEO_DATA } from "../data/pageSeo";
import CarrierLookup from "../components/CarrierLookup";
import InquiryForm from "../components/InquiryForm";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";
import SmartLink from "../components/SmartLink";

/**
 * "Already Applied" page (Handbook Steps 26 + 28).
 */
export default function AlreadyApplied({
  onNavigate,
}: {
  onNavigate: (view: View) => void;
}) {
  const currentPath = "/already-applied";

  const readiness = [
    {
      icon: FileCheck2,
      title: "BOC-3 on file",
      text: "Interstate operating authority isn't activated until a BOC-3 process agent designation is on file. If you applied without one, this is usually the first gap.",
    },
    {
      icon: ShieldCheck,
      title: "Insurance filings active",
      text: "For-hire authority requires electronic BMC-91 commercial truck insurance filings to be in place before activation. Your consultant can check what FMCSA shows on your record.",
    },
    {
      icon: CalendarCheck,
      title: "Recurring deadlines tracked",
      text: "UCR registration each year, MCS-150 every two years, IFTA renewals, Form 2290 for heavy vehicles — the deadlines that come due after you're active.",
    },
    {
      icon: Truck,
      title: "New entrant audit ahead",
      text: "New carriers typically face a New Entrant Safety Audit within the first 12 months. Driver Qualification File records, Drug & Alcohol Consortium enrollment, maintenance files and Hours-of-Service logs are the focus.",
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
          <LinkedProse
            text={`The paperwork between "applied" and "actively hauling" trips up a lot of new carriers — especially BOC-3 process agent filings, BMC-91 insurance filings, and UCR. Start with a free status lookup below, then let a ${BRAND.parent} representative walk you through anything that's missing.`}
            currentPath={currentPath}
            maxLinks={4}
          />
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
                <p className="text-sm text-gray-600 leading-relaxed">
                  <LinkedProse
                    text={item.text}
                    currentPath={currentPath}
                    maxLinks={3}
                  />
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Clickable Keywords & Connected Web Articles */}
      <KeywordClusterSection
        heading="Post-Application Readiness Keywords & Troubleshooting Guides"
        subheading="Click any topic below to diagnose pending authority holds, missing filings, or first-year audit prep."
        shortKeywords={ALREADY_APPLIED_SEO_DATA.shortKeywords}
        longKeywords={ALREADY_APPLIED_SEO_DATA.longKeywords}
        externalArticles={ALREADY_APPLIED_SEO_DATA.externalArticles}
        currentPath={currentPath}
      />

      {/* Strong Rich FAQs */}
      <div className="my-10">
        <RichFaqSection
          heading="Already Applied & FMCSA Lookup FAQs"
          faqs={ALREADY_APPLIED_SEO_DATA.faqs}
          currentPath={currentPath}
        />
      </div>

      {/* Inquiry */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start mt-14">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-navy mb-4">
            Have us check it with you
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Tell us where your application stands and a {BRAND.parent}{" "}
            representative will review your record with you and quote what — if
            anything — still needs to be filed. Government fees are separate, and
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
            <SmartLink
              to="/university"
              className="text-amber font-bold hover:underline"
            >
              lesson library
            </SmartLink>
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
        <SmartLink
          to="/free-authority-setup"
          className="text-amber font-bold inline-flex items-center hover:underline"
        >
          Haven't applied yet? See Free Authority Setup{" "}
          <ArrowRight className="w-4 h-4 ml-2" />
        </SmartLink>
      </div>
    </div>
  );
}
