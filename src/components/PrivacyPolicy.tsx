import { motion } from "motion/react";
import { ArrowLeft, Shield } from "lucide-react";
import { BRAND } from "../brand";

interface PrivacyPolicyProps {
  onBack: () => void;
}

export default function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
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
            <Shield className="w-8 h-8 text-amber" />
          </div>
          <h1 className="text-3xl font-bold text-navy">Privacy Policy</h1>
        </div>

        <div className="text-gray-600 space-y-6">
          <p className="text-sm italic">Last Updated: September 24, 2026</p>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">1. Who We Are</h2>
            <p>
              {BRAND.name} is a free education program powered by {BRAND.parent}
              , a private company. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you visit{" "}
              {BRAND.domain} and use our inquiry form. We are not affiliated with
              USDOT, FMCSA, or any government agency.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">2. Information We Collect</h2>
            <p>
              When you submit our website inquiry form, we collect only what we need
              to respond to you:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your name, email address, and phone number</li>
              <li>Your home state</li>
              <li>Your business stage and planned start timeframe</li>
              <li>Which services you're interested in</li>
              <li>An optional USDOT or MC number you choose to share</li>
            </ul>
            <p className="mt-3">
              We do not ask for payment information or sensitive documents through
              this website, and you should not send them through the inquiry form.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">3. How We Use Your Information</h2>
            <p>We use the information you provide to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Contact you to schedule a free consultation with a {BRAND.parent} representative</li>
              <li>Determine which services may be relevant to your operation</li>
              <li>Respond to your questions and requests</li>
              <li>Follow up with educational content and next-step guidance when you've asked for it</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">4. Consent and Opt-Out</h2>
            <p>
              By submitting the inquiry form, you agree that {BRAND.parent} may
              contact you by phone, email, or text about your inquiry. Consent is
              not a condition of any purchase. You can stop communications at any
              time by replying to any message, calling us, or emailing us — when you
              opt out, book an appointment, or enroll, we stop or change the
              follow-up accordingly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">5. Information Sharing</h2>
            <p>We do not sell or rent your personal information. We share it only with:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The {BRAND.parent} team members and representatives who handle your inquiry</li>
              <li>Service providers who help us operate our website and communications (such as our email and scheduling tools)</li>
              <li>Legal authorities if required by law or to protect our rights</li>
            </ul>
            <p className="mt-3">
              We do not submit anything to government agencies through this website.
              Any filing on your behalf happens only after you engage {BRAND.parent}{" "}
              for a specific service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">6. Data Security</h2>
            <p>
              We implement industry-standard security measures to maintain the safety
              of your personal information. However, no method of transmission over
              the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">7. Your Rights</h2>
            <p>
              Depending on your location, you may have the right to access, correct,
              or delete your personal information, and to withdraw consent. Please
              contact us to exercise these rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-4">8. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, contact us at:
              <br />
              Email:{" "}
              <a href={`mailto:${BRAND.email}`} className="text-amber font-bold hover:underline">
                {BRAND.email}
              </a>
              <br />
              Phone:{" "}
              <a href={`tel:${BRAND.phoneTel}`} className="text-amber font-bold hover:underline">
                {BRAND.phoneDisplay} ({BRAND.phoneAltDisplay})
              </a>
              <br />
              Hours: {BRAND.hours}
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
