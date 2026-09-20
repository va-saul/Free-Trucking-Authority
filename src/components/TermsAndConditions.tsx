import { motion } from "motion/react";
import { site } from "../config/site";
import { ArrowLeft, FileText } from "lucide-react";

interface TermsAndConditionsProps {
  onBack: () => void;
}

export default function TermsAndConditions({ onBack }: TermsAndConditionsProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-amber font-bold mb-8 hover:underline"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-5 sm:p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
      >
        <div className="flex items-center space-x-4 mb-8">
          <div className="p-3 bg-amber/10 rounded-xl">
            <FileText className="w-8 h-8 text-amber" />
          </div>
          <h1 className="text-3xl font-bold text-navy">Terms & Conditions</h1>
        </div>

        <div className="prose prose-slate max-w-none text-gray-600 space-y-6">
          <p className="text-sm italic">Last Updated: September 21, 2026</p>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the services provided by Free Trucking Authority ("we," "us," or "our"), you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">2. Description of Services</h2>
            <p>
              Free Trucking Authority is a private, third-party filing service. We assist commercial motor carriers with regulatory filings, including but not limited to USDOT registration, MC numbers, UCR filings, and BOC-3 process agent designations.
            </p>
            <p className="font-bold text-navy">
              DISCLAIMER: We are NOT a government agency. We are not affiliated with the FMCSA, USDOT, or any other government entity. You can file these documents directly with the government, often for a lower fee or for free.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">3. Fees and Payments</h2>
            <p>
              Our fees cover the preparation, submission, and management of your filings. All fees are disclosed prior to purchase. By submitting an application, you authorize us to charge the specified amount to your provided payment method.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">4. User Responsibilities</h2>
            <p>
              You are responsible for providing accurate and complete information. Providing false or misleading information to government agencies can result in fines, penalties, or revocation of authority. You agree to indemnify us against any claims resulting from inaccurate information provided by you.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">5. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Free Trucking Authority shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services or any delays in government processing times.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">6. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, and logos, is the property of Free Trucking Authority and is protected by copyright laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">7. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of the United States and the state in which our primary business is registered.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">8. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Your continued use of our services following any changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">9. Fees, Payment & Refunds</h2>
            <p>
              No payment is collected through this website. After you submit a request, a filing specialist confirms the total (government fees plus our service fee) and sends a secure payment link. Government fees are paid to the respective agency and are non-refundable once a filing is submitted. Service fees are refundable if we have not yet begun work on your filing.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">10. Contact</h2>
            <p>
              {site.name} is operated by {site.parent.name}. Questions about these terms can be sent to {site.email} or by calling {site.phone}.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
