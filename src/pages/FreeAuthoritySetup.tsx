import { Fragment } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeDollarSign,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  Info,
  PhoneCall,
  Users,
} from "lucide-react";
import {
  BRAND,
  PRICING_NOTES,
  SERVICES,
  SERVICE_GROUPS,
  type View,
} from "../brand";
import { SETUP_SEO_DATA } from "../data/pageSeo";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";
import SmartLink from "../components/SmartLink";
import AddToCart from "../shop/AddToCart";

/**
 * "Free Authority Setup" page (Handbook Steps 25–27 + Appendix B).
 *
 * Pricing follows the October 2026 "Ancillary Services Price List" (2027 QP price
 * list): Ancillary Only = Standard, Factoring or Insurance = discounted, and
 * Circle Network = free processing on every listed service.
 *
 * Guardrails preserved:
 *  - Government fees are displayed separately.
 *  - Every service on the Oct 2026 price list is free in the Circle tier.
 *  - IRP renewal is not on the schedule.
 *  - No claim that every service is needed or that third-party costs are covered.
 */
export default function FreeAuthoritySetup({
  onNavigate,
}: {
  onNavigate: (view: View) => void;
}) {
  const currentPath = "/free-authority-setup";

  const tiers = [
    {
      name: "Standard",
      price: "Full schedule",
      rule: "For everyone. QP processing fees as published, one service at a time or as a package.",
      highlight: false,
    },
    {
      name: "Factoring or Insurance",
      price: "50% off",
      rule: "For QP factoring clients or QP insurance clients — the discounted tier from the schedule below.",
      highlight: false,
    },
    {
      name: "Circle Network",
      price: "Most fees free",
      rule: "Requires factoring plus a preferred insurance vendor. Most processing fees on the schedule are waived for Circle members.",
      highlight: true,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page header */}
      <div className="max-w-3xl mb-14">
        <p className="text-amber font-bold text-sm uppercase tracking-widest mb-3">
          Free Authority Setup
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-navy mb-6 leading-tight">
          Everything between "I want my own authority" and "I'm hauling."
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-4">
          <LinkedProse
            text={`The education here is free. When you want ${BRAND.parent} to do the paperwork for you, you pay QP processing fees — published below, with no surprises — plus the government fees, which are separate and go straight to the agencies.`}
            currentPath={currentPath}
            maxLinks={3}
          />
        </p>
        <p className="text-gray-600 leading-relaxed">
          Not sure which of these your operation needs? Click any service's guide link
          below or request a free consultation. You won't be sold services you don't
          need.
        </p>
      </div>

      {/* Authority Aging cross-link */}
      <SmartLink
        to="/authority-aging-setup"
        className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-navy text-white rounded-3xl px-6 py-5 mb-14 hover:bg-navy/95 transition-colors"
      >
        <span className="text-sm md:text-base">
          <span className="text-amber font-black uppercase tracking-widest text-xs block mb-1">
            Authority Aging Setup · $500 flat
          </span>
          Waiting out the 90-day broker minimum? Get the FMCSA authority
          application plus an insurance quote in one flat-fee setup.
        </span>
        <span className="inline-flex items-center gap-2 font-black text-amber whitespace-nowrap">
          See what&apos;s included
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </SmartLink>

      {/* How it works */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          {
            icon: GraduationCap,
            title: "1. Learn for free",
            text: "Read the Before Applying lessons in the University library so you understand startup costs and USDOT number vs. MC rules before spending anything.",
          },
          {
            icon: PhoneCall,
            title: "2. Talk it through",
            text: `Request help and a ${BRAND.parent} representative schedules a free consultation to determine what your operation actually requires.`,
          },
          {
            icon: BadgeDollarSign,
            title: "3. We handle the paperwork",
            text: "A signed agreement and payment (or approved Circle Network waiver) start the work. QP prepares and manages your filings; government fees are paid separately.",
          },
        ].map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gray-50 p-6 rounded-3xl border border-gray-100"
          >
            <step.icon className="w-8 h-8 text-amber mb-4" />
            <h3 className="font-bold text-navy mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <LinkedProse text={step.text} currentPath={currentPath} maxLinks={3} />
            </p>
          </motion.div>
        ))}
      </div>

      {/* Pricing tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`p-6 rounded-3xl border ${
              tier.highlight
                ? "bg-navy text-white border-navy"
                : "bg-white text-navy border-gray-100 shadow-sm"
            }`}
          >
            <h3
              className={`font-bold text-lg mb-1 ${
                tier.highlight ? "text-amber" : "text-navy"
              }`}
            >
              {tier.name}
            </h3>
            <p
              className={`text-2xl font-black mb-3 ${
                tier.highlight ? "text-white" : "text-navy"
              }`}
            >
              {tier.price}
            </p>
            <p
              className={`text-sm leading-relaxed ${
                tier.highlight ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {tier.rule}
            </p>
          </div>
        ))}
      </div>

      {/* Pricing table (Appendix B) with direct Lesson & Article links */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-6">
        <div className="px-6 py-5 border-b border-gray-100 bg-gray-50">
          <h2 className="text-xl font-bold text-navy">
            QP Processing Fee Schedule
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            QP processing fees only — government fees are separate and set by the
            agencies. Click any guide link to read what each filing does.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-navy/60 border-b border-gray-100">
                <th className="px-6 py-3 font-bold">Service & Free Guides</th>
                <th className="px-4 py-3 font-bold">Frequency</th>
                <th className="px-4 py-3 font-bold text-right">Standard</th>
                <th className="px-4 py-3 font-bold text-right">
                  Factoring or Insurance
                </th>
                <th className="px-6 py-3 font-bold text-right">Circle Network</th>
              </tr>
            </thead>
            <tbody>
              {SERVICE_GROUPS.map((group) => (
                <Fragment key={group}>
                  <tr className="bg-gray-50/80">
                    <td
                      colSpan={5}
                      className="px-6 py-2 text-xs font-black uppercase tracking-widest text-navy/70"
                    >
                      {group}
                    </td>
                  </tr>
                  {SERVICES.filter((s) => s.group === group).map((s) => (
                    <tr
                      key={s.id}
                      className="border-t border-gray-100 hover:bg-amber/5 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <p className="font-bold text-navy">{s.name}</p>
                        <p className="text-xs text-gray-500 mt-1 max-w-md leading-relaxed">
                          {s.blurb}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          <SmartLink
                            to={`/articles/${s.articleSlug}`}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-navy hover:text-amber transition-colors"
                          >
                            <FileText className="w-3 h-3 text-amber" />
                            <span>Web Article</span>
                          </SmartLink>
                          <SmartLink
                            to={`/university/${s.lessonSlug}`}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-navy hover:text-amber transition-colors"
                          >
                            <BookOpen className="w-3 h-3 text-amber" />
                            <span>University Lesson</span>
                          </SmartLink>
                        </div>
                        <AddToCart id={`service-${s.id}`} className="service-add-cart" />
                      </td>
                      <td className="px-4 py-4 text-gray-500 whitespace-nowrap">
                        {s.frequency}
                      </td>
                      <td className="px-4 py-4 text-right font-bold text-navy">
                        ${s.standard}
                      </td>
                      <td className="px-4 py-4 text-right font-bold text-navy">
                        ${s.discounted}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {s.circle === "free" ? (
                          <span className="inline-block bg-amber/10 text-amber font-black px-3 py-1 rounded-lg">
                            Free
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-navy/60 font-bold text-xs whitespace-nowrap">
                            Confirm with rep*
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-5 border-t border-gray-100 bg-gray-50">
          <div className="flex items-start space-x-2 mb-3">
            <Info className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
            <ul className="space-y-2">
              {PRICING_NOTES.map((note, i) => (
                <li key={i} className="text-xs text-gray-500 leading-relaxed">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* What the fees don't cover */}
      <div className="bg-amber/10 border border-amber/20 rounded-3xl p-6 md:p-8 mb-12">
        <h3 className="font-bold text-navy mb-3">The fine print, up front</h3>
        <ul className="space-y-2 text-sm text-navy/80 leading-relaxed">
          <li className="flex items-start space-x-2">
            <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
            <span>
              Government fees are separate — they're set by FMCSA, the IRS and state
              agencies, not by QP.
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
            <span>
              Some services are one-time; others renew annually or every two years.
              The Frequency column shows which.
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
            <span>
              You may not need every service listed — your consultation determines
              what applies to your operation.
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
            <span>
              Not all third-party costs are covered by Circle membership — insurance
              premiums, truck payments and fuel remain your business costs.
            </span>
          </li>
        </ul>
      </div>

      {/* Clickable Keywords & Connected Web Articles */}
      <KeywordClusterSection
        heading="Authority Setup Topics, Keywords & Filing Guides"
        subheading="Research every filing on this page through our free companion Web Articles and official government links."
        shortKeywords={SETUP_SEO_DATA.shortKeywords}
        longKeywords={SETUP_SEO_DATA.longKeywords}
        externalArticles={SETUP_SEO_DATA.externalArticles}
        currentPath={currentPath}
      />

      {/* Strong Rich FAQs */}
      <div className="my-10">
        <RichFaqSection
          heading="Authority Setup & Pricing FAQs"
          subheading="Answers to common questions on filing order, separate government charges, and tier waivers."
          faqs={SETUP_SEO_DATA.faqs}
          currentPath={currentPath}
        />
      </div>

      {/* CTA */}
      <div className="bg-navy rounded-3xl p-8 md:p-12 text-center">
        <Users className="w-10 h-10 text-amber mx-auto mb-4" />
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Ready to hand off the paperwork?
        </h2>
        <p className="text-gray-300 mb-8 max-w-xl mx-auto">
          Request a free consultation and a {BRAND.parent} representative will map
          out exactly what you need — and what you don't.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => onNavigate("contact")}
            className="bg-amber text-navy font-black py-4 px-8 rounded-xl hover:bg-amber/90 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <span>Request Help</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={`tel:${BRAND.phoneTel}`}
            className="border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center space-x-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {BRAND.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
