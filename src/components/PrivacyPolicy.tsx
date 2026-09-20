import { motion } from "motion/react";
import { site } from "../config/site";
import { ArrowLeft, Shield } from "lucide-react";

interface PrivacyPolicyProps {
  onBack: () => void;
}

export default function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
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
            <Shield className="w-8 h-8 text-amber" />
          </div>
          <h1 className="text-3xl font-bold text-navy">Privacy Policy</h1>
        </div>

        <div className="prose prose-slate max-w-none text-gray-600 space-y-6">
          <p className="text-sm italic">Last Updated: September 21, 2026</p>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">1. Introduction</h2>
            <p>
              Free Trucking Authority ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">2. Information We Collect</h2>
            <p>We collect information that you provide directly to us when you register for our services, including:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Personal identifiers (Name, Email Address, Phone Number)</li>
              <li>Business information (Company Name, Address, EIN/Tax ID)</li>
              <li>Operational data (USDOT Number, MC Number, Fleet Size)</li>
              <li>Payment information (Processed securely via third-party providers)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process and file your regulatory documents with the FMCSA, DOT, and state agencies.</li>
              <li>Communicate with you regarding your filings, compliance status, and renewals.</li>
              <li>Provide customer support and respond to your inquiries.</li>
              <li>Improve our website and service offerings.</li>
              <li>Send you important updates regarding trucking regulations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">4. Information Sharing</h2>
            <p>
              We do not sell or rent your personal information to third parties. We share your information only with:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Government agencies (FMCSA, USDOT, State Departments of Transportation) as required to perform our services.</li>
              <li>Service providers who assist us in operating our website and conducting our business (e.g., payment processors).</li>
              <li>Legal authorities if required by law or to protect our rights.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">5. Data Security</h2>
            <p>
              We implement industry-standard security measures to maintain the safety of your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">6. Your Rights</h2>
            <p>
              Depending on your location, you may have the right to access, correct, or delete your personal information. Please contact us to exercise these rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">7. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              Email: {site.email}
              <br />
              Phone: {site.phone}
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
