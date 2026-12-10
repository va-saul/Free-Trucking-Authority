import { useState } from "react";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import { BRAND, type View } from "../brand";
import { ALL_ARTICLES, ARTICLE_CATEGORIES } from "../data/articles";
import { UNIVERSITY_SEO_DATA } from "../data/pageSeo";
import KeywordClusterSection from "../components/KeywordClusterSection";
import RichFaqSection from "../components/RichFaqSection";
import SmartLink from "../components/SmartLink";
import { imgSet } from "../lib/images";

export default function Articles({
  onNavigate,
}: {
  onNavigate: (view: View) => void;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof ARTICLE_CATEGORIES)[number]>("All Topics");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = ALL_ARTICLES.filter((art) => {
    const matchesCat =
      selectedCategory === "All Topics" || art.category === selectedCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      art.title,
      art.excerpt,
      art.category,
      ...art.shortKeywords.map((k) => k.keyword),
      ...art.longKeywords.map((k) => k.keyword),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <p className="text-amber font-bold text-sm uppercase tracking-widest mb-3">
          {BRAND.name} · Knowledge Base
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-navy mb-5 leading-tight">
          Trucking Authority Web Articles & Compliance Guides
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Plain-English guides built for owner-operators and small fleets — covering
          USDOT vs. MC numbers, BOC-3 process agents, commercial truck insurance,
          IFTA & IRP plates, UCR, Form 2290, safety audits, and healthy cash flow.
        </p>
      </div>

      {/* Search + Category Filter */}
      <div className="bg-gray-50 p-4 sm:p-6 rounded-3xl border border-gray-100 mb-12 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-amber absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by keyword (e.g., BOC-3, IFTA, Form 2290, insurance, LLC, SCAC, audit)…"
            aria-label="Search web articles by keyword"
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-gray-200 text-navy placeholder:text-gray-400 outline-none focus:border-amber transition-colors text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-navy text-white"
                  : "bg-white text-navy/75 border border-gray-200 hover:border-amber"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-amber/50 transition-all overflow-hidden flex flex-col group"
          >
            <SmartLink to={`/articles/${article.slug}`} className="block overflow-hidden">
              <img
                {...imgSet(article.heroImage, "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw")}
                alt={article.heroAlt}
                loading="lazy"
                decoding="async"
                width={640}
                height={360}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </SmartLink>

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber bg-amber/10 px-3 py-1 rounded-full">
                  {article.category}
                </span>
                <span className="inline-flex items-center text-xs text-gray-400 gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber" />
                  {article.readMinutes} min
                </span>
              </div>

              <h2 className="text-lg font-bold text-navy mb-2 leading-snug group-hover:text-amber transition-colors">
                <SmartLink to={`/articles/${article.slug}`}>
                  {article.title}
                </SmartLink>
              </h2>

              <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">
                {article.excerpt}
              </p>

              {/* Clickable topic tags */}
              <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-gray-100">
                {article.shortKeywords.slice(0, 3).map((kw) => (
                  <SmartLink
                    key={kw.keyword}
                    to={kw.to}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-gray-50 text-navy/80 hover:bg-navy hover:text-white transition-colors"
                  >
                    {kw.keyword}
                  </SmartLink>
                ))}
              </div>

              <SmartLink
                to={`/articles/${article.slug}`}
                className="inline-flex items-center text-sm font-bold text-navy group-hover:text-amber transition-colors"
              >
                <BookOpen className="w-4 h-4 text-amber mr-2" />
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </SmartLink>
            </div>
          </article>
        ))}
      </div>

      {/* Topic Keyword Hub */}
      <KeywordClusterSection
        heading="Browse Topics by Short-Tail & Long-Tail Search Keywords"
        subheading="Jump directly to any illustrated University lesson, deep-dive Web Article, or primary federal portal."
        shortKeywords={UNIVERSITY_SEO_DATA.shortKeywords}
        longKeywords={UNIVERSITY_SEO_DATA.longKeywords}
        externalArticles={UNIVERSITY_SEO_DATA.externalArticles}
        currentPath="/articles"
      />

      {/* Strong Rich FAQs */}
      <div className="mt-8">
        <RichFaqSection
          heading="Motor Carrier Authority & Compliance FAQs"
          faqs={UNIVERSITY_SEO_DATA.faqs}
          currentPath="/articles"
        />
      </div>

      {/* CTA */}
      <div className="mt-14 bg-navy rounded-3xl p-8 md:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-amber font-bold text-xs uppercase tracking-widest mb-2">
            Step-by-Step Curriculum
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Want the 10-lesson guided course from start to finish?
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Follow our four University categories in exact launch order — then request
            a free consultation whenever you want {BRAND.parent} to handle filings.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
          <SmartLink
            to="/university"
            className="bg-amber text-navy font-black py-3.5 px-6 rounded-xl hover:bg-amber/90 transition-colors text-center"
          >
            Open University Lessons
          </SmartLink>
          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="border-2 border-white text-white font-bold py-3.5 px-6 rounded-xl hover:bg-white/10 transition-colors"
          >
            Request Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
