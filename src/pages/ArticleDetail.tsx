import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Info,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { BRAND, type View } from "../brand";
import { ALL_ARTICLES, getArticleBySlug } from "../data/articles";
import { getLessonBySlug } from "../data/lessons";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";
import SmartLink from "../components/SmartLink";
import { imgSet } from "../lib/images";

export default function ArticleDetail({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: (view: View) => void;
}) {
  const article = getArticleBySlug(slug) ?? ALL_ARTICLES[0];
  const currentPath = `/articles/${article.slug}`;

  const relatedLessons = article.relatedLessonSlugs
    .map((s) => getLessonBySlug(s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      itemScope
      itemType="https://schema.org/Article"
    >
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500">
          <li>
            <SmartLink to="/" className="hover:text-amber transition-colors">
              Home
            </SmartLink>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <SmartLink to="/articles" className="hover:text-amber transition-colors">
              Web Articles
            </SmartLink>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-navy font-bold">{article.title}</li>
        </ol>
      </nav>

      <div className="mb-6">
        <SmartLink
          to="/articles"
          className="inline-flex items-center text-sm font-bold text-amber hover:underline"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to All Web Articles
        </SmartLink>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8">
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center text-xs font-black uppercase tracking-widest text-navy bg-amber px-3.5 py-1 rounded-full">
                {article.category}
              </span>
              <span className="inline-flex items-center text-xs text-gray-500 gap-1">
                <Clock className="w-3.5 h-3.5 text-amber" />
                {article.readMinutes} min read
              </span>
              <span className="inline-flex items-center text-xs text-gray-500 gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber" />
                Reviewed{" "}
                <time dateTime={article.updatedDate}>{article.updatedDate}</time>
              </span>
            </div>

            <h1
              itemProp="headline"
              className="text-3xl sm:text-4xl md:text-5xl font-black text-navy leading-tight mb-5"
            >
              {article.title}
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {article.excerpt}
            </p>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <img
                src={BRAND.instructorImage}
                alt={`${BRAND.instructorName}, ${BRAND.name}`}
                width={56}
                height={56}
                className="w-14 h-14 rounded-2xl object-cover flex-shrink-0 border-2 border-amber"
              />
              <div>
                <p className="text-sm font-bold text-navy">
                  Reviewed by {BRAND.instructorName} · {BRAND.name}
                </p>
                <p className="text-xs text-gray-500">
                  Powered by {BRAND.parent} · Grounded in published federal & state carrier rules
                </p>
              </div>
            </div>
          </header>

          {/* Hero Figure */}
          <figure className="mb-10 rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
            <img
              {...imgSet(article.heroImage, "(min-width: 1024px) 896px, 100vw")}
              alt={article.heroAlt}
              width={1280}
              height={720}
              fetchPriority="high"
              decoding="async"
              className="w-full h-64 sm:h-96 object-cover"
            />
            <figcaption className="px-5 py-3 text-xs text-gray-500 italic bg-white border-t border-gray-100">
              {article.heroCaption}
            </figcaption>
          </figure>

          {/* AEO / GEO Direct Answer Box */}
          <aside
            aria-label="Direct Answer Summary"
            className="mb-10 rounded-3xl bg-navy text-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center gap-2 text-amber text-xs font-black uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Direct Answer & Core Summary</span>
            </div>
            <p className="text-base text-gray-100 leading-relaxed mb-6 font-medium">
              {article.quickAnswer}
            </p>
            <div className="border-t border-white/15 pt-5">
              <h2 className="text-sm font-black uppercase tracking-wider text-amber mb-3">
                Essential Carrier Takeaways
              </h2>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-gray-200 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber mt-0.5 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Step Diagram */}
          <section className="mb-12 bg-amber/10 border border-amber/25 rounded-3xl p-6 sm:p-8">
            <p className="text-xs font-black uppercase tracking-widest text-navy/70 mb-1">
              Action Blueprint
            </p>
            <h2 className="text-xl sm:text-2xl font-black text-navy mb-2">
              {article.diagram.title}
            </h2>
            <p className="text-sm text-navy/75 mb-6">{article.diagram.subtitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {article.diagram.steps.map((step) => (
                <div
                  key={step.badge + step.heading}
                  className="bg-white rounded-2xl p-5 border border-amber/20 shadow-2xs"
                >
                  <span className="inline-block text-[11px] font-black uppercase tracking-widest text-navy bg-amber/25 px-2.5 py-0.5 rounded-lg mb-2">
                    {step.badge}
                  </span>
                  <h3 className="font-bold text-navy text-base mb-1.5">
                    {step.heading}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Sections */}
          <div className="space-y-12" itemProp="articleBody">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4 leading-snug">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base text-gray-700 leading-relaxed"
                    >
                      <LinkedProse
                        text={para}
                        currentPath={currentPath}
                        maxLinks={3}
                      />
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-5 space-y-3 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber mt-1 flex-shrink-0" />
                        <span>
                          <LinkedProse
                            text={bullet}
                            currentPath={currentPath}
                            maxLinks={2}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="mt-6 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs">
                    <div className="px-5 py-3 bg-navy text-white text-xs font-bold uppercase tracking-wider">
                      {section.table.caption}
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-navy/70">
                            {section.table.headers.map((h) => (
                              <th key={h} className="px-4 py-3 font-bold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="border-t border-gray-100 hover:bg-amber/5"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 leading-relaxed ${
                                    cIdx === 0
                                      ? "font-bold text-navy"
                                      : "text-gray-600"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {section.callout && (
                  <div className="mt-6 bg-amber/10 border border-amber/30 rounded-2xl p-5 flex items-start gap-3">
                    <Info className="w-5 h-5 text-amber mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-navy text-sm mb-1">
                        {section.callout.title}
                      </p>
                      <p className="text-sm text-navy/85 leading-relaxed">
                        {section.callout.body}
                      </p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          {/* Paired University Lessons */}
          <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-amber" />
              <h2 className="text-xs font-black uppercase tracking-widest text-navy">
                Paired University Lessons
              </h2>
            </div>
            <div className="space-y-3">
              {relatedLessons.map((les) => (
                <SmartLink
                  key={les.slug}
                  to={`/university/${les.slug}`}
                  className="group block p-3.5 rounded-2xl bg-white border border-gray-200/80 hover:border-amber transition-all"
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber block mb-1">
                    Lesson {les.number} · {les.categoryTitle}
                  </span>
                  <span className="text-sm font-bold text-navy group-hover:text-amber transition-colors block leading-snug">
                    {les.title}
                  </span>
                </SmartLink>
              ))}
              <SmartLink
                to="/university"
                className="inline-flex items-center text-xs font-bold text-navy hover:text-amber pt-1"
              >
                Explore all 10 University Lessons{" "}
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </SmartLink>
            </div>
          </div>

          {/* Related Web Articles */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs">
            <h2 className="text-xs font-black uppercase tracking-widest text-navy/70 mb-4">
              Continue Reading
            </h2>
            <div className="space-y-3">
              {relatedArticles.map((art) => (
                <SmartLink
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="group block p-3 rounded-2xl bg-gray-50 hover:bg-amber/10 transition-colors"
                >
                  <span className="text-[10px] font-bold uppercase text-amber block">
                    {art.category}
                  </span>
                  <span className="text-sm font-bold text-navy group-hover:text-amber leading-snug block">
                    {art.title}
                  </span>
                </SmartLink>
              ))}
            </div>
          </div>

          {/* Consultation CTA */}
          <div className="bg-navy text-white rounded-3xl p-6">
            <p className="text-amber text-xs font-black uppercase tracking-widest mb-2">
              Need Filing Support?
            </p>
            <h2 className="text-lg font-bold mb-2">
              See exact published processing fees
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed mb-5">
              Compare Standard, 50% Discounted, and Circle Network tiers — with
              government agency fees always clearly separated.
            </p>
            <div className="space-y-2.5">
              <SmartLink
                to="/free-authority-setup"
                className="w-full bg-amber text-navy font-black py-3 px-4 rounded-xl hover:bg-amber/90 transition-colors text-sm block text-center"
              >
                View Processing Fee Schedule
              </SmartLink>
              <a
                href={`tel:${BRAND.phoneTel}`}
                className="w-full border border-white/25 text-white font-bold py-2.5 px-4 rounded-xl hover:bg-white/10 transition-colors text-xs flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Clickable Short-Tail & Long-Tail Keywords */}
      <div className="mt-14">
        <KeywordClusterSection
          heading="Related Short-Tail & Long-Tail Keywords"
          subheading="Click any keyword below to explore companion guides, University lessons, and official federal sources."
          shortKeywords={article.shortKeywords}
          longKeywords={article.longKeywords}
          externalArticles={article.externalArticles}
          currentPath={currentPath}
        />
      </div>

      {/* Strong Rich FAQs */}
      <div className="mt-8">
        <RichFaqSection
          heading="Frequently Asked Questions on This Topic"
          faqs={article.faqs}
          currentPath={currentPath}
        />
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 bg-gray-50 border border-gray-200 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold text-navy mb-1">
            Have questions specific to your home state or truck?
          </h2>
          <p className="text-sm text-gray-600">
            Schedule a free consultation with {BRAND.parent} — real specialists, zero
            obligation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("contact")}
          className="bg-navy text-white font-bold py-3.5 px-7 rounded-xl hover:bg-navy/90 transition-colors flex-shrink-0"
        >
          Request Free Consultation
        </button>
      </div>
    </article>
  );
}
