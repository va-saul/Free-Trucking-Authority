import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { FaqItem } from "../data/types";
import LinkedProse from "./LinkedProse";

interface RichFaqSectionProps {
  heading?: string;
  subheading?: string;
  faqs: FaqItem[];
  currentPath: string;
  background?: "gray" | "white";
}

/**
 * AEO / SEO / GEO Rich FAQ Section.
 * Keeps 100% of every FAQ answer rendered in semantic HTML at all times so
 * search crawlers and non-JS AI bots index every word cleanly, while providing
 * smooth accordion controls + an Expand All toggle for human readers.
 */
export default function RichFaqSection({
  heading = "Frequently Asked Questions",
  subheading = "Straight answers to the real questions prospective and active authority owners search most.",
  faqs,
  currentPath,
  background = "gray",
}: RichFaqSectionProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set([0, 1]));

  const allOpen = openIndices.size === faqs.length;

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenIndices(new Set([0]));
    } else {
      setOpenIndices(new Set(faqs.map((_, idx) => idx)));
    }
  };

  return (
    <section
      className={`py-16 ${
        background === "gray" ? "bg-gray-50 rounded-3xl px-4 sm:px-8" : ""
      }`}
      aria-labelledby="rich-faq-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center space-x-2 text-amber font-bold text-xs uppercase tracking-widest mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Verified Answers & Compliance Reference</span>
            </div>
            <h2
              id="rich-faq-heading"
              className="text-2xl md:text-4xl font-bold text-navy"
            >
              {heading}
            </h2>
            {subheading && (
              <p className="text-sm md:text-base text-gray-600 mt-2 max-w-2xl">
                {subheading}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-auto text-xs font-bold text-navy bg-white hover:bg-amber/10 border border-gray-200 px-4 py-2 rounded-xl transition-colors"
          >
            {allOpen ? "Collapse Answers" : `Expand All (${faqs.length})`}
          </button>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndices.has(i);
            const panelId = `faq-answer-${i}`;
            return (
              <div
                key={faq.q}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => toggleIndex(i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full flex items-center justify-between gap-4 text-left px-6 py-4 hover:bg-amber/5 transition-colors"
                  >
                    <span itemProp="name" className="font-bold text-navy text-base leading-snug">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      itemProp="text"
                      className="px-6 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100"
                    >
                      <LinkedProse text={faq.a} currentPath={currentPath} maxLinks={2} />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
