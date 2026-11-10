import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeDollarSign,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  Info,
  PhoneCall,
  Quote,
  ShieldCheck,
  Truck,
  XCircle,
} from "lucide-react";
import { BRAND, type View } from "../brand";
import { AUTHORITY_AGING_SEO_DATA } from "../data/pageSeo";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";
import AddToCart from "../shop/AddToCart";

/**
 * Authority Aging Setup — flat-fee offer page.
 *
 * Scope guardrails:
 *  - The $500 fee buys exactly two deliverables: an FMCSA authority
 *    application and a commercial insurance quote.
 *  - No method detail, no savings promise, no guarantee of broker or insurer
 *    acceptance, no claim that insurance or government fees are included.
 */

const PRICE = 500;
const PRODUCT_ID = "authority-aging-setup";

export default function AuthorityAging({
  onNavigate,
}: {
  onNavigate: (view: View) => void;
}) {
  const currentPath = "/authority-aging-setup";

  const problemCards = [
    {
      icon: CalendarClock,
      title: "The 90-day blockade",
      text: "Many major freight brokers and insurance companies want to see an authority that has been active for at least 90 days — some want a full year — before they will work with a new MC.",
    },
    {
      icon: BadgeDollarSign,
      title: "Full-price premiums with no loads",
      text: "If you wait it out while paying full commercial truck insurance, you can burn thousands of dollars before you ever haul your first load.",
    },
    {
      icon: Truck,
      title: "Your authority ages either way",
      text: "The clock only starts when the authority exists. Set it up now and let it age in the background while you keep your day job or lease onto another carrier.",
    },
  ];

  const included = [
    {
      icon: FileCheck2,
      title: "FMCSA Authority Application",
      text: "Also referred to as FMCSA liability downsizing: we prepare and submit the necessary paperwork to the FMCSA for your motor carrier authority, so the clock starts as early as possible.",
    },
    {
      icon: ShieldCheck,
      title: "Insurance Quote for Your Current Needs",
      text: "We work up a commercial truck insurance quote around what you actually need right now — not a policy you are forced to buy from us, and not a quote for a fleet you don't run yet.",
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Request the setup",
      text: `Call ${BRAND.phoneDisplay} or send a consultation request. We confirm your entity details and what your operation looks like today.`,
    },
    {
      number: "2",
      title: "We file the authority",
      text: "Your FMCSA authority application is prepared and submitted, so the 90-day clock starts as early as possible.",
    },
    {
      number: "3",
      title: "You get an insurance quote",
      text: "A commercial insurance quote is prepared for your current needs. You decide what, if anything, to bind — and your authority keeps aging while you work.",
    },
  ];

  const notIncluded = [
    "Government filing fees — set by FMCSA and state agencies, paid separately",
    "Insurance premiums — the quote is not coverage, and premiums go to the insurer",
    "Dispatch, factoring, bookkeeping or ongoing compliance management",
    "Any guarantee that a specific broker, shipper or insurer will accept your authority",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero + flat-fee card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
        <div className="lg:col-span-7">
          <p className="text-amber font-bold text-sm uppercase tracking-widest mb-3">
            Authority Aging Setup
          </p>
          <h1 className="text-3xl md:text-5xl font-black text-navy mb-6 leading-tight">
            Get past the 90-day broker blockade without breaking the bank.
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Some major freight brokers and insurance companies won&apos;t work
            with brand-new MC authorities. They want to see an authority that has
            been active for at least 90 days to a year. If you wait it out while
            paying full commercial truck insurance, you could waste thousands of
            dollars before hauling your first load.
          </p>
          <p className="text-gray-600 leading-relaxed">
            <LinkedProse
              text={`Our Authority Aging Setup takes the sting out of the timing problem for a flat fee of $${PRICE}. We file your FMCSA authority application and structure the insurance side around the most affordable legal route available — letting your authority age in the background while you keep your day job or lease onto another carrier.`}
              currentPath={currentPath}
              maxLinks={3}
            />
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5"
        >
          <div className="h-full bg-navy text-white rounded-3xl p-8 flex flex-col shadow-lg">
            <p className="text-amber text-xs font-black uppercase tracking-widest mb-3">
              Flat fee · one-time
            </p>
            <p className="text-6xl font-black leading-none mb-2">${PRICE}</p>
            <p className="text-sm text-gray-300 mb-6">
              QP processing fee for the Authority Aging Setup.
            </p>
            <ul className="space-y-3 text-sm mb-8">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
                <span>FMCSA authority application prepared and submitted</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
                <span>Commercial insurance quote for your current needs</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
                <span>Authority starts aging while you keep working</span>
              </li>
            </ul>
            <div className="mt-auto space-y-3">
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="w-full bg-amber text-navy font-black py-3.5 px-6 rounded-xl hover:bg-amber/90 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <span>Request Authority Aging</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <AddToCart
                id={PRODUCT_ID}
                className="w-full border border-white/30 text-white font-bold py-3 px-6 rounded-xl hover:bg-white/10 transition-colors disabled:opacity-60 disabled:cursor-default"
              />
              <p className="text-[11px] text-gray-400 text-center leading-relaxed">
                Government fees and insurance premiums are separate.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* The problem */}
      <div className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-navy mb-3">
          Why a brand-new authority gets turned away
        </h2>
        <p className="text-gray-600 max-w-3xl mb-8 leading-relaxed">
          Brokers and insurers price risk, and a brand-new MC looks like risk.
          Aging the authority is how you get past that minimum — without carrying
          a full commercial insurance bill while you wait.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problemCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-gray-50 p-6 rounded-3xl border border-gray-100"
            >
              <div className="w-10 h-10 rounded-2xl bg-navy flex items-center justify-center mb-4">
                <card.icon className="w-5 h-5 text-amber" />
              </div>
              <h3 className="font-bold text-navy mb-2">{card.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* What's included + scope */}
      <div className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2">
              What&apos;s included in the ${PRICE} setup
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Two deliverables. That&apos;s the whole service.
            </p>
          </div>
          <span className="inline-flex items-center self-start sm:self-auto bg-amber/15 text-navy text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full">
            ${PRICE} flat
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {included.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-2xl bg-amber/15 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-navy" />
                </div>
                <h3 className="font-black text-navy text-lg leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="bg-navy rounded-3xl p-6 md:p-8 text-white">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-amber mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-bold mb-2">Straight about the scope</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                We only provide two things: the FMCSA authority application and a
                commercial insurance quote. We are not selling you a policy, a
                dispatch service, and we don&apos;t publish how the filing and
                coverage structure is built — your representative walks you
                through that on your call. Approval and activation decisions
                belong to FMCSA and to the insurance underwriter, not to us.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-navy mb-8">
          How the setup works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="relative bg-white rounded-3xl border border-gray-100 shadow-sm p-7"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-amber text-navy font-black mb-4">
                {step.number}
              </span>
              <h3 className="font-bold text-navy mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                <LinkedProse text={step.text} currentPath={currentPath} maxLinks={2} />
              </p>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Not included */}
      <div className="bg-amber/10 border border-amber/20 rounded-3xl p-6 md:p-8 mb-10">
        <h2 className="font-bold text-navy text-xl mb-4">
          What the ${PRICE} does not cover
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {notIncluded.map((item) => (
            <div key={item} className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-navy/50 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-navy/80 leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-navy/60 leading-relaxed mt-5">
          {BRAND.parent} is a private third-party provider, not a government
          agency. You can always apply for authority and request insurance quotes
          on your own. Authority remains subject to FMCSA and state compliance
          rules while it ages.
        </p>
      </div>

      {/* Testimonial-style pull quote about the reason, not invented proof */}
      <div className="bg-navy rounded-3xl p-8 md:p-12 text-white mb-14">
        <Quote className="w-9 h-9 text-amber mb-4" />
        <p className="text-xl md:text-2xl font-bold leading-snug max-w-4xl">
          If the broker won&apos;t look at you until your authority is 90 days
          old, the cheapest move is to start the clock today — not to wait it out
          on a full-price insurance policy.
        </p>
        <p className="text-amber text-sm font-bold mt-5">
          Authority Aging Setup · ${PRICE} flat
        </p>
      </div>

      {/* Clickable keywords & connected guides */}
      <KeywordClusterSection
        heading="Authority Aging, Insurance & Broker Guides"
        subheading="Read the free guides behind the 90-day requirement, insurance filings, and what it costs to start an authority."
        shortKeywords={AUTHORITY_AGING_SEO_DATA.shortKeywords}
        longKeywords={AUTHORITY_AGING_SEO_DATA.longKeywords}
        externalArticles={AUTHORITY_AGING_SEO_DATA.externalArticles}
        currentPath={currentPath}
      />

      {/* FAQs */}
      <div className="my-10">
        <RichFaqSection
          heading="Authority Aging Setup FAQs"
          subheading="Exactly what the flat fee buys, what it doesn't, and how aging an authority works."
          faqs={AUTHORITY_AGING_SEO_DATA.faqs}
          currentPath={currentPath}
        />
      </div>

      {/* CTA */}
      <div className="bg-amber rounded-3xl p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-3xl font-black text-navy mb-4">
          Start the 90-day clock now.
        </h2>
        <p className="text-navy/80 font-medium mb-8 max-w-xl mx-auto">
          A {BRAND.parent} representative will confirm your details, file the
          FMCSA authority application and prepare your insurance quote — one flat
          ${PRICE} fee.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => onNavigate("contact")}
            className="bg-navy text-white font-black py-4 px-8 rounded-xl hover:bg-navy/90 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>Request Authority Aging Setup</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={`tel:${BRAND.phoneTel}`}
            className="bg-white text-navy font-bold py-4 px-8 rounded-xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {BRAND.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
