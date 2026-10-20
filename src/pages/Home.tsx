import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeDollarSign,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  XCircle,
} from "lucide-react";
import { BRAND, type View } from "../brand";
import { HOME_SEO_DATA } from "../data/pageSeo";
import InquiryForm from "../components/InquiryForm";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";
import SmartLink from "../components/SmartLink";

/**
 * Homepage — section order fixed by Handbook Step 26:
 * approved offer + visible conditions -> two choices (not yet applied /
 * already applied) -> Brandon introduction -> included services & excluded
 * charges -> Circle benefits -> genuine proof (+ connected topic graph) ->
 * Strong Rich FAQs -> inquiry form.
 *
 * No invented statistics, testimonials or savings claims (Step 26 "genuine
 * proof"; Appendix A "do not invent").
 */
export default function Home({ onNavigate }: { onNavigate: (view: View) => void }) {
  const included = [
    "Free lessons and guides on starting and running your trucking authority",
    "A free consultation to figure out which USDOT number, BOC-3, IRP or IFTA filings your operation actually needs",
    "Preparation, submission and management of the paperwork for the services you choose",
    "Published processing fees — discounted for QP freight factoring or commercial truck insurance clients, and free for Circle Network members on most services",
  ];

  const excluded = [
    "Government fees — these are set by FMCSA, the IRS and state agencies, and are always paid separately",
    "Third-party costs such as commercial truck insurance premiums, truck payments or fuel — Circle Network membership does not mean all of your business costs are covered",
    "Services you don't need — not every carrier requires every item on our schedule",
  ];

  const proof = [
    {
      icon: GraduationCap,
      title: "Education-first, always free",
      text: "The lessons, web articles and Readiness Check on this site cost nothing and pitch nothing you haven't asked about.",
    },
    {
      icon: FileCheck2,
      title: "Published, transparent pricing",
      text: "Every QP processing fee is on our pricing page — including what's included, what's excluded, and which fees belong to the government.",
    },
    {
      icon: CheckCircle2,
      title: "Real people, real number",
      text: "Call 833-ROAD-HOG during staffed hours and a QP team member picks up — no bots, no runaround.",
    },
    {
      icon: BadgeDollarSign,
      title: "Backed by QP Trucking Solutions",
      text: "Trucking Authority University is the education program of QP Trucking Solutions, a full-service trucking back-office provider.",
    },
  ];

  return (
    <>
      {/* 1. Offer with visible conditions */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-navy overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="/images/lessons/authority-or-lease-on.jpg"
            alt="Owner-operator standing beside a commercial semi-truck tractor at sunrise"
            width={1280}
            height={720}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="text-amber font-bold text-sm uppercase tracking-widest mb-4">
              {BRAND.name} · Powered by {BRAND.parent}
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Learn the paperwork side of trucking —{" "}
              <span className="text-amber">free.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              We teach prospective and current authority owners how to start and run
              the business side of a trucking company — from LLC, USDOT and MC filings
              to BOC-3, IFTA, UCR and healthy cash flow. When you're ready for
              hands-on help, {BRAND.parent} handles the filings for you.
            </p>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 mb-10 text-sm text-gray-200 leading-relaxed">
              <strong className="text-white">The offer, in plain terms:</strong> the
              education on this site is free. QP processing fees apply when QP files
              for you — they're discounted for QP factoring or insurance clients and
              waived for Circle Network members on most services.{" "}
              <strong className="text-white">Government fees are separate.</strong>{" "}
              <SmartLink
                to="/free-authority-setup"
                className="text-amber font-bold hover:underline"
              >
                See the full pricing schedule →
              </SmartLink>
            </div>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <SmartLink
                to="/free-authority-setup"
                className="bg-amber hover:bg-amber/90 text-navy font-bold py-4 px-8 rounded-xl text-center transition-all transform hover:scale-105"
              >
                I haven't applied yet
              </SmartLink>
              <SmartLink
                to="/already-applied"
                className="border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl text-center transition-all"
              >
                I've already applied
              </SmartLink>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>Free illustrated lessons & web articles</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>
                  Real humans at{" "}
                  <a
                    href={`tel:${BRAND.phoneTel}`}
                    className="text-white font-bold hover:text-amber"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>Published pricing, no surprises</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Two choices: not yet applied / already applied */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Where are you in the process?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything on this site starts from one of two places.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
            >
              <h3 className="text-xl font-bold text-navy mb-3">Not yet applied</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                <LinkedProse
                  text="You're researching or planning your trucking authority. Start with the Before Applying lessons on startup costs and USDOT number vs. MC authority, then see what QP's processing fees do and don't cover."
                  currentPath="/"
                  maxLinks={3}
                />
              </p>
              <SmartLink
                to="/free-authority-setup"
                className="text-amber font-bold inline-flex items-center hover:underline"
              >
                Explore Free Authority Setup <ArrowRight className="w-4 h-4 ml-2" />
              </SmartLink>
            </motion.div>
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
            >
              <h3 className="text-xl font-bold text-navy mb-3">Already applied</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                <LinkedProse
                  text="Your application is in — or your authority is active. Run a free Readiness Check on your USDOT or MC number and verify BOC-3, BMC-91 insurance, UCR, and New Entrant Safety Audit readiness."
                  currentPath="/"
                  maxLinks={4}
                />
              </p>
              <SmartLink
                to="/already-applied"
                className="text-amber font-bold inline-flex items-center hover:underline"
              >
                Get readiness help <ArrowRight className="w-4 h-4 ml-2" />
              </SmartLink>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Brandon introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/3 w-full max-w-sm">
              <div className="bg-navy rounded-3xl overflow-hidden shadow-md border border-navy/10">
                <img
                  src={BRAND.instructorImage}
                  alt={`${BRAND.instructorName}, Instructor at ${BRAND.name}`}
                  loading="lazy"
                  width={480}
                  height={560}
                  className="w-full h-80 object-cover object-top"
                />
                <div className="p-6 text-center">
                  <p className="text-white text-2xl font-black">
                    {BRAND.instructorName}
                  </p>
                  <p className="text-amber text-xs font-bold uppercase tracking-widest mt-1">
                    Your Instructor · {BRAND.name}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-2/3">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
                Meet Brandon
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                <LinkedProse
                  text={`Brandon is the voice behind ${BRAND.name}. In short, plain-English lessons and guides, he walks through the paperwork and business decisions every authority owner faces — from choosing between your own trucking authority and leasing on, to keeping UCR, MCS-150, Form 2290 and IFTA deadlines from sneaking up on you.`}
                  currentPath="/"
                  maxLinks={5}
                />
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Every written lesson in our University library and every guide in our
                Web Articles hub is free to read right now — no fluff, no jargon, just
                the steps in order.
              </p>
              <div className="flex flex-wrap gap-4">
                <SmartLink
                  to="/university"
                  className="bg-navy text-white font-bold py-4 px-8 rounded-xl hover:bg-navy/90 transition-all"
                >
                  Browse the Lesson Library
                </SmartLink>
                <SmartLink
                  to="/articles"
                  className="bg-amber/15 text-navy font-bold py-4 px-8 rounded-xl hover:bg-amber/25 transition-all"
                >
                  Read All Web Articles
                </SmartLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Included services and excluded charges */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              What's Included — and What Isn't
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We'd rather you know exactly where your money goes before you talk to
              anyone.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-navy text-lg mb-6 flex items-center">
                <CheckCircle2 className="w-5 h-5 text-amber mr-2" /> Covered by QP
                processing fees
              </h3>
              <ul className="space-y-4">
                {included.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start space-x-3 text-sm text-gray-600 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
                    <span>
                      <LinkedProse text={item} currentPath="/" maxLinks={3} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-navy text-lg mb-6 flex items-center">
                <XCircle className="w-5 h-5 text-navy/40 mr-2" /> Not included
              </h3>
              <ul className="space-y-4">
                {excluded.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start space-x-3 text-sm text-gray-600 leading-relaxed"
                  >
                    <XCircle className="w-4 h-4 text-navy/40 mt-0.5 flex-shrink-0" />
                    <span>
                      <LinkedProse text={item} currentPath="/" maxLinks={2} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Circle benefits */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <p className="text-amber font-bold text-sm uppercase tracking-widest mb-4">
                Circle Network
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                One team. Most filing fees waived.
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Carriers who factor with QP <em>and</em> use a preferred insurance
                vendor qualify for the Circle Network — where most of the processing
                fees on our published schedule are waived entirely. Factoring and
                insurance clients also get access to the Nation's Largest Fuel
                Discount Network.
              </p>
              <SmartLink
                to="/circle-network"
                className="inline-block bg-amber text-navy font-bold py-4 px-8 rounded-xl hover:bg-amber/90 transition-all transform hover:scale-105"
              >
                How Circle Works
              </SmartLink>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-white/10 border border-white/20 rounded-3xl p-8">
                <p className="text-amber font-black text-4xl mb-2">Circle</p>
                <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                  Example: an LLC setup that costs a new customer $300 in QP
                  processing fees is free for Circle Network members.
                </p>
                <div className="space-y-3 text-sm">
                  {[
                    "Factoring or insurance client → discounted fees",
                    "Factoring + preferred insurance → Circle → most fees waived",
                    "Government fees always remain separate",
                  ].map((line, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
                      <span className="text-gray-200">{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Genuine proof + Connected Keyword & Article Graph */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Why Carriers Trust Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Not awards or made-up numbers — just how we actually operate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {proof.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="bg-gray-50 p-6 rounded-3xl border border-gray-100"
              >
                <item.icon className="w-8 h-8 text-amber mb-4" />
                <h3 className="font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  <LinkedProse text={item.text} currentPath="/" maxLinks={2} />
                </p>
              </motion.div>
            ))}
          </div>

          {/* Clickable Short-Tail & Long-Tail Keyword Hub */}
          <KeywordClusterSection
            heading="Popular Trucking Authority Topics & Web Articles"
            subheading="Explore every step of starting, activating, insuring, and maintaining your motor carrier authority through clickable short-tail and long-tail guides."
            shortKeywords={HOME_SEO_DATA.shortKeywords}
            longKeywords={HOME_SEO_DATA.longKeywords}
            externalArticles={HOME_SEO_DATA.externalArticles}
            currentPath="/"
          />
        </div>
      </section>

      {/* 7. Strong Rich FAQs */}
      <div className="bg-gray-50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RichFaqSection
            heading="Frequently Asked Questions"
            subheading="Clear answers on free education, published QP processing fees, Circle Network waivers, and government filings."
            faqs={HOME_SEO_DATA.faqs}
            currentPath="/"
          />
        </div>
      </div>

      {/* 8. Inquiry form */}
      <section id="contact" className="py-20 bg-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Request Help
            </h2>
            <p className="text-gray-300">
              Questions about your authority, or ready for a hand with the paperwork?
              Tell us where you are — a {BRAND.parent} representative will reach out
              to schedule a free consultation.
            </p>
          </div>
          <InquiryForm
            heading="Free Consultation Request"
            onDark
            onOpenPrivacy={() => onNavigate("privacy")}
          />
        </div>
      </section>
    </>
  );
}
