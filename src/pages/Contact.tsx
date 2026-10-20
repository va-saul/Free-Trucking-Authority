import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { BRAND, US_STATES, type View } from "../brand";
import { CONTACT_SEO_DATA } from "../data/pageSeo";
import InquiryForm from "../components/InquiryForm";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";

/**
 * Contact page (Handbook Steps 19 + 23).
 */
export default function Contact({
  onNavigate,
}: {
  onNavigate: (view: View) => void;
}) {
  const currentPath = "/contact";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mb-12">
        <p className="text-amber font-bold text-sm uppercase tracking-widest mb-3">
          Contact
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-navy mb-6 leading-tight">
          Talk to a real person
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          <LinkedProse
            text={`Questions about trucking authority, Circle Network eligibility, BOC-3, IFTA, or where your paperwork stands? Call, email, or send the inquiry form — a ${BRAND.parent} representative will get back to you during staffed hours.`}
            currentPath={currentPath}
            maxLinks={4}
          />
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start mb-14">
        {/* Contact cards */}
        <div className="lg:col-span-2 space-y-4">
          <a
            href={`tel:${BRAND.phoneTel}`}
            className="flex items-start space-x-4 bg-navy text-white p-6 rounded-3xl hover:bg-navy/90 transition-all"
          >
            <PhoneCall className="w-6 h-6 text-amber flex-shrink-0 mt-1" />
            <div>
              <p className="font-bold text-lg">{BRAND.phoneDisplay}</p>
              <p className="text-sm text-gray-300">
                ({BRAND.phoneAltDisplay}) — tap to call
              </p>
            </div>
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="flex items-start space-x-4 bg-gray-50 border border-gray-100 p-6 rounded-3xl hover:border-amber transition-all"
          >
            <Mail className="w-6 h-6 text-amber flex-shrink-0 mt-1" />
            <div>
              <p className="font-bold text-lg text-navy">{BRAND.email}</p>
              <p className="text-sm text-gray-500">Email us — tap to compose</p>
            </div>
          </a>
          <div className="flex items-start space-x-4 bg-gray-50 border border-gray-100 p-6 rounded-3xl">
            <Clock className="w-6 h-6 text-amber flex-shrink-0 mt-1" />
            <div>
              <p className="font-bold text-lg text-navy">Staffed hours</p>
              <p className="text-sm text-gray-500">{BRAND.hours}</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 bg-gray-50 border border-gray-100 p-6 rounded-3xl">
            <MapPin className="w-6 h-6 text-amber flex-shrink-0 mt-1" />
            <div>
              <p className="font-bold text-lg text-navy">
                Serving authority owners nationwide
              </p>
              <p className="text-sm text-gray-500">
                We work with carriers across all {US_STATES.length - 1} states and
                the District of Columbia.
              </p>
            </div>
          </div>
          <div className="bg-amber/10 border border-amber/20 p-6 rounded-3xl text-sm text-navy/80 leading-relaxed">
            After hours? Send the inquiry form and we'll call you back the next
            business day. We never ask for payment or sensitive documents through
            this website — services begin only after a signed agreement and payment
            or an approved waiver.
          </div>
        </div>

        {/* Inquiry form */}
        <div className="lg:col-span-3">
          <InquiryForm
            heading="Send an Inquiry"
            onOpenPrivacy={() => onNavigate("privacy")}
          />
        </div>
      </div>

      {/* Clickable Keywords & Guides */}
      <KeywordClusterSection
        heading="Helpful Guides While You Wait for Your Call"
        shortKeywords={CONTACT_SEO_DATA.shortKeywords}
        longKeywords={CONTACT_SEO_DATA.longKeywords}
        externalArticles={CONTACT_SEO_DATA.externalArticles}
        currentPath={currentPath}
      />

      {/* Strong Rich FAQs */}
      <div className="mt-8">
        <RichFaqSection
          heading="Consultation & Support FAQs"
          faqs={CONTACT_SEO_DATA.faqs}
          currentPath={currentPath}
        />
      </div>
    </div>
  );
}
