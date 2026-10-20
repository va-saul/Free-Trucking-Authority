import { ArrowUpRight, BookOpen, ExternalLink, Search, Tag } from "lucide-react";
import type { ExternalReference, KeywordLink } from "../data/types";
import SmartLink from "./SmartLink";

interface KeywordClusterSectionProps {
  heading?: string;
  subheading?: string;
  shortKeywords: KeywordLink[];
  longKeywords: KeywordLink[];
  externalArticles?: ExternalReference[];
  currentPath: string;
}

/**
 * Clickable Short-Tail & Long-Tail Keyword Hub + Related Official Web Articles.
 * Connects every page and lesson cleanly to in-depth Web Articles and authoritative
 * agency resources so crawlers and readers discover related topics effortlessly.
 */
export default function KeywordClusterSection({
  heading = "Explore Related Topics, Keywords & Web Articles",
  subheading = "Click any short-tail topic or long-tail question below to open the dedicated web article or official regulatory guide.",
  shortKeywords,
  longKeywords,
  externalArticles = [],
  currentPath,
}: KeywordClusterSectionProps) {
  const filteredShort = shortKeywords.filter((k) => k.to !== currentPath);
  const filteredLong = longKeywords.filter((k) => k.to !== currentPath);

  return (
    <section
      className="py-12 border-t border-gray-100"
      aria-labelledby="keyword-cluster-heading"
    >
      <div className="mb-8">
        <p className="text-amber font-bold text-xs uppercase tracking-widest mb-2">
          Connected Knowledge Graph
        </p>
        <h2
          id="keyword-cluster-heading"
          className="text-2xl md:text-3xl font-bold text-navy mb-2"
        >
          {heading}
        </h2>
        <p className="text-sm text-gray-600 max-w-3xl leading-relaxed">
          {subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Short-tail keywords */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-8 h-8 rounded-xl bg-navy flex items-center justify-center">
              <Tag className="w-4 h-4 text-amber" />
            </span>
            <div>
              <h3 className="font-bold text-navy text-base">Short-Tail Keywords</h3>
              <p className="text-xs text-gray-500">Core trucking & compliance topics</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {filteredShort.map((item) => (
              <SmartLink
                key={`${item.keyword}-${item.to}`}
                to={item.to}
                external={item.external}
                className="inline-flex items-center space-x-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-gray-50 text-navy border border-gray-200/80 hover:bg-navy hover:text-white hover:border-navy transition-all group"
              >
                <span>{item.keyword}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </SmartLink>
            ))}
          </div>
        </div>

        {/* Long-tail keywords */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-8 h-8 rounded-xl bg-amber/15 flex items-center justify-center">
              <Search className="w-4 h-4 text-navy" />
            </span>
            <div>
              <h3 className="font-bold text-navy text-base">
                Long-Tail Search Guides
              </h3>
              <p className="text-xs text-gray-500">
                Specific step-by-step questions linked to full web articles
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredLong.map((item) => {
              const isExternal =
                item.external ||
                item.to.startsWith("http://") ||
                item.to.startsWith("https://");
              return (
                <SmartLink
                  key={`${item.keyword}-${item.to}`}
                  to={item.to}
                  external={isExternal}
                  className="flex items-start justify-between gap-2 p-3 rounded-2xl bg-gray-50/90 border border-gray-200/70 hover:border-amber hover:bg-amber/5 transition-all group"
                >
                  <span className="text-xs font-semibold text-navy leading-snug group-hover:text-navy">
                    {item.keyword}
                  </span>
                  {isExternal ? (
                    <ExternalLink className="w-3.5 h-3.5 text-amber flex-shrink-0 mt-0.5" />
                  ) : (
                    <BookOpen className="w-3.5 h-3.5 text-amber flex-shrink-0 mt-0.5" />
                  )}
                </SmartLink>
              );
            })}
          </div>
        </div>
      </div>

      {/* Primary official web articles & regulatory sources */}
      {externalArticles.length > 0 && (
        <div className="bg-navy/5 rounded-3xl p-6 border border-navy/10">
          <h3 className="text-sm font-black uppercase tracking-widest text-navy mb-4 flex items-center gap-2">
            <ExternalLink className="w-4 h-4 text-amber" />
            <span>Official Agency & Industry Web Articles</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {externalArticles.map((ref) => (
              <SmartLink
                key={ref.url + ref.title}
                to={ref.url}
                external
                className="bg-white p-4 rounded-2xl border border-gray-200/80 hover:border-amber shadow-2xs transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-amber bg-amber/10 px-2.5 py-0.5 rounded-full mb-2">
                    {ref.publisher}
                  </span>
                  <h4 className="text-sm font-bold text-navy mb-1.5 leading-snug group-hover:text-amber transition-colors">
                    {ref.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {ref.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center text-xs font-bold text-navy group-hover:text-amber">
                  Read official resource <ExternalLink className="w-3 h-3 ml-1.5" />
                </span>
              </SmartLink>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
