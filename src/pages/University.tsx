import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Clock,
  FileText,
  Fuel,
  GraduationCap,
  Rocket,
  Route,
  Search,
  Wrench,
  Youtube,
} from "lucide-react";
import { BRAND, LESSON_CATEGORIES, type View } from "../brand";
import { ALL_ARTICLES } from "../data/articles";
import { UNIVERSITY_SEO_DATA } from "../data/pageSeo";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";
import SmartLink from "../components/SmartLink";
import { imgSet } from "../lib/images";

/**
 * University page (Handbook Steps 29 + 34, enriched with clickable full written
 * & illustrated lessons, keyword clusters, and Strong Rich FAQs).
 */
const CATEGORY_ICONS = [Rocket, BookOpen, Route, Wrench];

export default function University({
  onNavigate: _onNavigate,
}: {
  onNavigate: (view: View) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("q") ?? "";
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = LESSON_CATEGORIES.filter((cat) =>
    activeCategory === "all" ? true : cat.id === activeCategory
  )
    .map((cat) => ({
      ...cat,
      lessons: cat.lessons.filter((lesson) => {
        if (!normalizedQuery) return true;
        const text = [
          lesson.title,
          lesson.description,
          cat.title,
          ...lesson.featuredKeywords.map((k) => k.label),
        ]
          .join(" ")
          .toLowerCase();
        return text.includes(normalizedQuery);
      }),
    }))
    .filter((cat) => cat.lessons.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <p className="text-amber font-bold text-sm uppercase tracking-widest mb-3">
          {BRAND.name} · Free Illustrated Curriculum
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-navy mb-6 leading-tight">
          The lesson library
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          <LinkedProse
            text="Short, practical lessons on the paperwork and business side of trucking — from USDOT number vs. operating authority and BOC-3 filings to commercial truck insurance, freight factoring, and your annual IFTA and UCR calendar. Click any lesson card below to read the full illustrated guide, explore connected web articles, and review FAQs."
            currentPath="/university"
            maxLinks={5}
          />
        </p>
        <div className="bg-amber/10 border border-amber/20 rounded-2xl p-4 text-sm text-navy/85 leading-relaxed flex items-start space-x-3">
          <GraduationCap className="w-5 h-5 text-amber mt-0.5 flex-shrink-0" />
          <p>
            Every full written lesson, comparison table, and checklist is available
            right now — click any card to dive in, while video editions continue
            rolling out for our YouTube channel and social highlights.
          </p>
        </div>
      </div>

      {/* Interactive Search & Category Filter */}
      <div className="bg-gray-50 border border-gray-100 rounded-3xl p-4 sm:p-6 mb-14 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-amber absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter lessons by topic or keyword (e.g., lease-on, startup costs, USDOT, insurance, BOC-3, broker, IFTA)…"
            aria-label="Filter lessons by keyword"
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-gray-200 text-navy placeholder:text-gray-400 outline-none focus:border-amber transition-colors text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeCategory === "all"
                ? "bg-navy text-white"
                : "bg-white text-navy/75 border border-gray-200 hover:border-amber"
            }`}
          >
            All 4 Stages (10 Lessons)
          </button>
          {LESSON_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat.id
                  ? "bg-navy text-white"
                  : "bg-white text-navy/75 border border-gray-200 hover:border-amber"
              }`}
            >
              {idx + 1}. {cat.title} ({cat.lessons.length})
            </button>
          ))}
        </div>
      </div>

      {/* Categories & Clickable Lesson Cards */}
      <div className="space-y-16">
        {visibleCategories.map((category) => {
          const originalIndex = LESSON_CATEGORIES.findIndex(
            (c) => c.id === category.id
          );
          const Icon = CATEGORY_ICONS[originalIndex] ?? BookOpen;
          return (
            <section key={category.id} id={category.id}>
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-11 h-11 rounded-2xl bg-navy flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy">{category.title}</h2>
                  <p className="text-sm text-gray-500">{category.intro}</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {category.lessons.map((lesson, li) => {
                  const lessonHref = `/university/${lesson.slug}`;
                  return (
                    <motion.article
                      key={lesson.slug}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: li * 0.05 }}
                      className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-amber/60 transition-all overflow-hidden flex flex-col group"
                    >
                      {/* Clickable Lesson Card Image */}
                      <SmartLink
                        to={lessonHref}
                        className="relative block overflow-hidden bg-navy"
                      >
                        <img
                          {...imgSet(lesson.image, "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw")}
                          alt={lesson.imageAlt}
                          loading="lazy"
                          decoding="async"
                          width={640}
                          height={360}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center text-[10px] font-black uppercase tracking-widest text-navy bg-amber px-3 py-1 rounded-full shadow-xs">
                          Lesson {lesson.number}
                        </span>
                      </SmartLink>

                      {/* Card Body */}
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between text-xs text-gray-400 mb-2.5">
                          <span className="font-semibold text-navy/60">
                            {category.title}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-amber" />
                            {lesson.readMinutes} min read
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-navy mb-2 leading-snug group-hover:text-amber transition-colors">
                          <SmartLink to={lessonHref}>{lesson.title}</SmartLink>
                        </h3>

                        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">
                          {lesson.description}
                        </p>

                        {/* Clickable Keyword Links inside each Lesson Card */}
                        <div className="pt-3 mb-5 border-t border-gray-100">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                            Related Article Keywords:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {lesson.featuredKeywords.map((kw) => (
                              <SmartLink
                                key={kw.label}
                                to={kw.to}
                                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-gray-50 text-navy hover:bg-navy hover:text-white border border-gray-200/70 transition-colors"
                              >
                                {kw.label}
                              </SmartLink>
                            ))}
                          </div>
                        </div>

                        {/* Clickable Open Lesson CTA */}
                        <SmartLink
                          to={lessonHref}
                          className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-navy/5 group-hover:bg-amber text-navy font-bold text-sm transition-colors"
                        >
                          <span>Read Full Illustrated Lesson</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </SmartLink>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Companion Web Articles Showcase */}
      <section className="mt-20 pt-14 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-amber font-bold text-xs uppercase tracking-widest mb-2">
              Deep-Dive Reference Library
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-navy">
              Companion Web Articles & Filing Guides
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Explore specialized guides covering every filing, tax deadline, and
              safety regulation referenced in our lessons.
            </p>
          </div>
          <SmartLink
            to="/articles"
            className="inline-flex items-center text-sm font-bold text-amber hover:underline"
          >
            View All {ALL_ARTICLES.length} Web Articles{" "}
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </SmartLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ALL_ARTICLES.slice(0, 4).map((article) => (
            <SmartLink
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="bg-gray-50 hover:bg-white p-5 rounded-3xl border border-gray-200/80 hover:border-amber transition-all flex flex-col justify-between group"
            >
              <div>
                <FileText className="w-6 h-6 text-amber mb-3" />
                <span className="text-[10px] font-black uppercase tracking-wider text-navy/60 block mb-1">
                  {article.category}
                </span>
                <h3 className="text-sm font-bold text-navy group-hover:text-amber transition-colors leading-snug mb-2">
                  {article.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center text-xs font-bold text-navy group-hover:text-amber">
                Open Article <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </span>
            </SmartLink>
          ))}
        </div>
      </section>

      {/* Clickable Short-Tail & Long-Tail Keywords */}
      <div className="mt-12">
        <KeywordClusterSection
          heading="Short-Tail & Long-Tail Trucking Keywords"
          subheading="Click any short-tail topic or long-tail question below to open its full Web Article or official government guide."
          shortKeywords={UNIVERSITY_SEO_DATA.shortKeywords}
          longKeywords={UNIVERSITY_SEO_DATA.longKeywords}
          externalArticles={UNIVERSITY_SEO_DATA.externalArticles}
          currentPath="/university"
        />
      </div>

      {/* Strong Rich FAQs */}
      <div className="mt-8">
        <RichFaqSection
          heading="University & Trucking Authority FAQs"
          subheading="Everything new and active authority owners ask about using our lessons, self-filing, and QP support."
          faqs={UNIVERSITY_SEO_DATA.faqs}
          currentPath="/university"
        />
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 bg-navy rounded-3xl p-8 md:p-12 text-white">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="lg:w-2/3">
            <Youtube className="w-10 h-10 text-amber mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Learn first, decide later
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Every lesson is free — no course to buy, no upsell hidden in episode
              three. Read the Before Applying lessons before you spend a dollar on
              anything, then decide whether you want {BRAND.parent} to handle the
              paperwork or do it yourself.
            </p>
            <SmartLink
              to="/free-authority-setup"
              className="inline-flex items-center space-x-2 bg-amber text-navy font-black py-3.5 px-6 rounded-xl hover:bg-amber/90 transition-all"
            >
              <span>See what setup really costs</span>
              <ArrowRight className="w-4 h-4" />
            </SmartLink>
          </div>
          <div className="lg:w-1/3 bg-white/10 border border-white/20 rounded-2xl p-6">
            <Fuel className="w-8 h-8 text-amber mb-3" />
            <h3 className="font-bold mb-2">Prefer to just ask?</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Call{" "}
              <a
                href={`tel:${BRAND.phoneTel}`}
                className="text-amber font-bold hover:underline"
              >
                {BRAND.phoneDisplay}
              </a>{" "}
              ({BRAND.phoneAltDisplay}) or email{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="text-amber font-bold hover:underline"
              >
                {BRAND.email}
              </a>{" "}
              — {BRAND.hours}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
