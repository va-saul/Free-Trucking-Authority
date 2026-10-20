import { motion } from "motion/react";
import {
  ArrowRight,
  CircleDollarSign,
  Fuel,
  Handshake,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BRAND, type View } from "../brand";
import { CIRCLE_SEO_DATA } from "../data/pageSeo";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";

/**
 * Circle Network page (Handbook Step 27 + Appendix B rules).
 */
export default function CircleNetwork({
  onNavigate,
}: {
  onNavigate: (view: View) => void;
}) {
  const currentPath = "/circle-network";

  const steps = [
    {
      icon: Truck,
      title: "Become a QP factoring client",
      text: "Get paid on your invoices through freight factoring without waiting on brokers. Factoring alone moves you to the discounted tier on the processing-fee schedule.",
    },
    {
      icon: ShieldCheck,
      title: "Use a preferred insurance vendor",
      text: "Circle requires factoring plus a preferred commercial truck insurance vendor. Pair the two and you qualify for Circle Network membership.",
    },
    {
      icon: CircleDollarSign,
      title: "Most processing fees waived",
      text: "As a Circle member, most of the processing fees on the published schedule — LLC setup, BOC-3, UCR, MCS-150, Form 2290, IFTA and more — are free. New authority application pricing is being confirmed; ask your representative.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-14">
        <p className="text-amber font-bold text-sm uppercase tracking-widest mb-3">
          Circle Network
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-navy mb-6 leading-tight">
          The more of your back office runs through QP, the less your filings cost.
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          <LinkedProse
            text={`The Circle Network is ${BRAND.parent}'s program for carriers who both use freight factoring with QP and place commercial truck insurance through a preferred vendor. Qualify, and most of the processing fees on our published schedule are waived. Government fees always remain separate.`}
            currentPath={currentPath}
            maxLinks={3}
          />
        </p>
      </div>

      {/* How it works */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gray-50 p-6 rounded-3xl border border-gray-100"
          >
            <div className="w-10 h-10 rounded-2xl bg-navy flex items-center justify-center mb-4">
              <step.icon className="w-5 h-5 text-amber" />
            </div>
            <h3 className="font-bold text-navy mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <LinkedProse text={step.text} currentPath={currentPath} maxLinks={3} />
            </p>
          </motion.div>
        ))}
      </div>

      {/* Tier comparison */}
      <div className="bg-navy rounded-3xl p-8 md:p-12 text-white mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          Where the tiers come from
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 border border-white/20 rounded-2xl p-6">
            <p className="text-amber font-black text-2xl mb-2">Standard</p>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              The published processing-fee schedule, available to anyone.
            </p>
            <p className="text-4xl font-black">100%</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">
              of schedule fees
            </p>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-2xl p-6">
            <p className="text-amber font-black text-2xl mb-2">
              Factoring or Insurance
            </p>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              One QP service — factoring or insurance.
            </p>
            <p className="text-4xl font-black">50% off</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">
              discounted tier
            </p>
          </div>
          <div className="bg-amber text-navy rounded-2xl p-6">
            <p className="font-black text-2xl mb-2">Circle Network</p>
            <p className="text-sm text-navy/80 leading-relaxed mb-4">
              Factoring plus a preferred insurance vendor.
            </p>
            <p className="text-4xl font-black">Free</p>
            <p className="text-xs text-navy/70 uppercase tracking-widest font-bold mt-1">
              most schedule fees waived
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-6 leading-relaxed">
          Government fees are separate in every tier and are paid to the agencies.
          Circle pricing for new authority applications is being confirmed — your
          representative will give you the current answer.
        </p>
      </div>

      {/* Fuel discount network */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-14">
        <div>
          <Fuel className="w-10 h-10 text-amber mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            The Nation's Largest Fuel Discount Network
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            QP factoring and insurance clients get access to the Nation's Largest
            Fuel Discount Network — savings at the pump that keep running alongside
            your discounted or waived filing fees.
          </p>
          <p className="text-sm text-gray-500 leading-relaxed">
            Ask your representative for current program details and participating
            locations.
          </p>
        </div>
        <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8">
          <Handshake className="w-8 h-8 text-amber mb-4" />
          <h3 className="font-bold text-navy mb-3">One team for the back office</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Factoring, insurance and compliance filings under one roof means your
            paperwork, your cash flow and your coverage stay in sync — and your
            representative can see the whole picture when you call{" "}
            <a
              href={`tel:${BRAND.phoneTel}`}
              className="font-bold text-navy hover:underline"
            >
              {BRAND.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>

      {/* Clickable Keywords & Connected Web Articles */}
      <KeywordClusterSection
        heading="Circle Network, Factoring & Insurance Guides"
        subheading="Explore how factoring cash flow, preferred insurance, and compliance waivers fit together."
        shortKeywords={CIRCLE_SEO_DATA.shortKeywords}
        longKeywords={CIRCLE_SEO_DATA.longKeywords}
        externalArticles={CIRCLE_SEO_DATA.externalArticles}
        currentPath={currentPath}
      />

      {/* Strong Rich FAQs */}
      <div className="my-10">
        <RichFaqSection
          heading="Circle Network Eligibility & Waiver FAQs"
          faqs={CIRCLE_SEO_DATA.faqs}
          currentPath={currentPath}
        />
      </div>

      {/* CTA */}
      <div className="bg-amber rounded-3xl p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-3xl font-black text-navy mb-4">
          Want to know if you qualify?
        </h2>
        <p className="text-navy/80 font-medium mb-8 max-w-xl mx-auto">
          A {BRAND.parent} representative can tell you in one call which tier you
          qualify for today — and what it would take to get to Circle.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => onNavigate("contact")}
            className="bg-navy text-white font-black py-4 px-8 rounded-xl hover:bg-navy/90 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <span>Request a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={`tel:${BRAND.phoneTel}`}
            className="bg-white text-navy font-bold py-4 px-8 rounded-xl hover:bg-gray-100 transition-all flex items-center justify-center space-x-2"
          >
            Call {BRAND.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
