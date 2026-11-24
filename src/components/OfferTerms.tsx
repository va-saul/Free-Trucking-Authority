import { motion } from "motion/react";
import { ArrowLeft, FileText } from "lucide-react";
import { BRAND } from "../brand";

/**
 * Offer Terms page (Handbook Step 25 lists "Offer Terms" among the required
 * website pages).
 *
 * Contents are limited to what the implementation handbook has confirmed:
 * the published fee schedule, tier eligibility, what's included/excluded,
 * and the pending items (new authority Circle pricing, IRP renewal pricing).
 * No refund terms are published — they are unresolved in the handbook.
 */
interface OfferTermsProps {
  onBack: () => void;
}

export default function OfferTerms({ onBack }: OfferTermsProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={onBack}
        className="flex items-center text-amber font-bold mb-8 hover:underline"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
      >
        <div className="flex items-center space-x-4 mb-8">
          <div className="p-3 bg-amber/10 rounded-xl">
            <FileText className="w-8 h-8 text-amber" />
          </div>
          <h1 className="text-3xl font-bold text-navy">Offer Terms</h1>
        </div>

        <div className="text-gray-600 space-y-6">
          <p className="text-sm italic">Last Updated: September 24, 2026</p>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">1. Who Makes This Offer</h2>
            <p>
              The services described on {BRAND.domain} are provided by{" "}
              {BRAND.parent}, a private company. {BRAND.name} is our free education
              program. We are not affiliated with, endorsed by, or acting on behalf
              of USDOT, FMCSA, the IRS, or any government agency. You may file
              documents directly with the relevant agencies yourself.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">2. The Offer</h2>
            <p>
              Education — lessons, guides and readiness checks — is free. When you
              engage {BRAND.parent} for filing assistance, QP processing fees apply
              as published on our pricing schedule. The discounted tier applies to
              QP factoring or insurance clients. Circle Network pricing requires
              factoring plus a preferred insurance vendor. Offer details are subject
              to a signed agreement before any service is performed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">3. Government Fees Are Separate</h2>
            <p>
              All government fees — charged by FMCSA, the IRS, state agencies and
              other authorities — are separate from QP processing fees and must be
              paid for your filings to be processed by those agencies. The QP fees
              on our schedule cover preparation and management of your paperwork
              only.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">4. One-Time and Recurring Services</h2>
            <p>
              Some services on the schedule are one-time (for example, LLC setup or
              a BOC-3 filing); others recur (for example, UCR registration is
              annual, the MCS-150 update is required every two years, and IFTA
              renews on its own cycle). The Frequency column on the pricing page
              identifies each. You are responsible for renewals of services you
              choose to maintain.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">5. Not Every Service Is Required</h2>
            <p>
              The services on our schedule are not all required for every carrier.
              What applies to you depends on your operation — for example, where
              and what you haul, your vehicle weight, and whether you operate
              interstate. Your free consultation determines what you actually need,
              and Circle Network membership does not cover third-party costs such as
              insurance premiums, vehicle costs, or government fees.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">6. Published Pricing</h2>
            <p>
              Every price on this site follows the October 2026 Ancillary Services
              Price List: ancillary-only pricing, 50% discounted pricing for QP
              factoring or insurance clients, and free QP processing for Circle
              Network members. IRP renewal pricing is not published at this time,
              and government fees remain separate in every tier.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">7. How Services Begin</h2>
            <p>
              Submitting the inquiry form does not create an engagement or obligate
              you to purchase anything. Services begin only after a signed
              agreement and payment, or an approved fee waiver, are in place —
              never through this website alone.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">8. Changes to This Offer</h2>
            <p>
              We may update the published schedule and these terms from time to
              time. The terms in your signed agreement govern any service you
              purchase. If something on this site and your agreement ever disagree,
              tell us — we'll honor the agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">9. Contact</h2>
            <p>
              Questions about these terms:{" "}
              <a href={`mailto:${BRAND.email}`} className="text-amber font-bold hover:underline">
                {BRAND.email}
              </a>{" "}
              or{" "}
              <a href={`tel:${BRAND.phoneTel}`} className="text-amber font-bold hover:underline">
                {BRAND.phoneDisplay} ({BRAND.phoneAltDisplay})
              </a>
              , {BRAND.hours}.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
