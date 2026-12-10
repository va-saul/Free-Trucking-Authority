import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { BRAND, type View } from "../brand";
import { getArticleBySlug } from "../data/articles";
import { ALL_LESSONS, getAdjacentLessons, getLessonBySlug } from "../data/lessons";
import KeywordClusterSection from "../components/KeywordClusterSection";
import LinkedProse from "../components/LinkedProse";
import RichFaqSection from "../components/RichFaqSection";
import SmartLink from "../components/SmartLink";
import { imgSet } from "../lib/images";

export default function LessonDetail({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: (view: View) => void;
}) {
  const lesson = getLessonBySlug(slug) ?? ALL_LESSONS[0];
  const { prev, next } = getAdjacentLessons(lesson.slug);
  const currentPath = `/university/${lesson.slug}`;

  const relatedArticles = lesson.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      itemScope
      itemType="https://schema.org/LearningResource"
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
            <SmartLink to="/university" className="hover:text-amber transition-colors">
              University
            </SmartLink>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-navy font-bold">{lesson.title}</li>
        </ol>
      </nav>

      {/* Top back bar */}
      <div className="mb-6">
        <SmartLink
          to="/university"
          className="inline-flex items-center text-sm font-bold text-amber hover:underline"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to University Lesson Library
        </SmartLink>
      </div>

      {/* Main layout with sticky table-of-contents sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8">
          {/* Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center text-xs font-black uppercase tracking-widest text-navy bg-amber px-3.5 py-1 rounded-full">
                Lesson {lesson.number}
              </span>
              <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-navy/80 bg-gray-100 px-3 py-1 rounded-full">
                {lesson.categoryTitle}
              </span>
              <span className="inline-flex items-center text-xs text-gray-500 gap-1">
                <Clock className="w-3.5 h-3.5 text-amber" />
                {lesson.readMinutes} min read
              </span>
              <span className="inline-flex items-center text-xs text-gray-500 gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber" />
                Updated{" "}
                <time dateTime={lesson.updatedDate}>{lesson.updatedDate}</time>
              </span>
            </div>

            <h1
              itemProp="name"
              className="text-3xl sm:text-4xl md:text-5xl font-black text-navy leading-tight mb-5"
            >
              {lesson.title}
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {lesson.summary}
            </p>

            {/* Instructor Attribution (E-E-A-T) */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <img
                src={BRAND.instructorImage}
                alt={`${BRAND.instructorName}, Lead Instructor at ${BRAND.name}`}
                width={56}
                height={56}
                className="w-14 h-14 rounded-2xl object-cover flex-shrink-0 border-2 border-amber"
              />
              <div>
                <p className="text-sm font-bold text-navy">
                  By {BRAND.instructorName} · Lead Instructor
                </p>
                <p className="text-xs text-gray-500">
                  {BRAND.name} · Powered by {BRAND.parent} · Free Educational Curriculum
                </p>
              </div>
            </div>
          </header>

          {/* Hero Photo */}
          <figure className="mb-10 rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
            <img
              {...imgSet(lesson.heroImage, "(min-width: 1024px) 896px, 100vw")}
              alt={lesson.heroAlt}
              width={1280}
              height={720}
              fetchPriority="high"
              decoding="async"
              className="w-full h-64 sm:h-96 object-cover"
            />
            <figcaption className="px-5 py-3 text-xs text-gray-500 italic bg-white border-t border-gray-100">
              {lesson.heroCaption}
            </figcaption>
          </figure>

          {/* AEO / GEO Quick Answer & Key Takeaways Box */}
          <aside
            aria-label="Quick Answer and Key Takeaways"
            className="mb-10 rounded-3xl bg-navy text-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center gap-2 text-amber text-xs font-black uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Quick Answer (Plain-English Summary)</span>
            </div>
            <p className="text-base text-gray-100 leading-relaxed mb-6 font-medium">
              {lesson.quickAnswer}
            </p>
            <div className="border-t border-white/15 pt-5">
              <h2 className="text-sm font-black uppercase tracking-wider text-amber mb-3">
                Key Takeaways Before You Move On
              </h2>
              <ul className="space-y-2.5">
                {lesson.keyTakeaways.map((point, idx) => (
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

          {/* Visual Step Diagram */}
          <section className="mb-12 bg-amber/10 border border-amber/25 rounded-3xl p-6 sm:p-8">
            <p className="text-xs font-black uppercase tracking-widest text-navy/70 mb-1">
              Visual Framework
            </p>
            <h2 className="text-xl sm:text-2xl font-black text-navy mb-2">
              {lesson.diagram.title}
            </h2>
            <p className="text-sm text-navy/75 mb-6">{lesson.diagram.subtitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {lesson.diagram.steps.map((step) => (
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

          {/* Main Content Sections */}
          <div className="space-y-12" itemProp="articleBody">
            {lesson.sections.map((section, idx) => (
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
                        <LinkedProse
                          text={section.callout.body}
                          currentPath={currentPath}
                          maxLinks={2}
                        />
                      </p>
                    </div>
                  </div>
                )}

                {/* Secondary visual figure after the first section */}
                {idx === 0 && (
                  <figure className="mt-8 rounded-3xl overflow-hidden border border-gray-100 shadow-xs bg-gray-50">
                    <img
                      {...imgSet(lesson.secondaryImage, "(min-width: 1024px) 896px, 100vw")}
                      alt={lesson.secondaryAlt}
                      loading="lazy"
                      decoding="async"
                      width={1280}
                      height={720}
                      className="w-full h-60 sm:h-80 object-cover"
                    />
                    <figcaption className="px-5 py-3 text-xs text-gray-500 italic bg-white border-t border-gray-100">
                      {lesson.secondaryCaption}
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          {/* On this page */}
          <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
            <h2 className="text-xs font-black uppercase tracking-widest text-navy/60 mb-4">
              In This Lesson
            </h2>
            <ul className="space-y-2.5 text-sm">
              {lesson.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-navy hover:text-amber font-medium leading-snug block transition-colors"
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#keyword-cluster-heading"
                  className="text-navy hover:text-amber font-medium block transition-colors"
                >
                  Short & Long-Tail Keyword Guides
                </a>
              </li>
              <li>
                <a
                  href="#rich-faq-heading"
                  className="text-navy hover:text-amber font-medium block transition-colors"
                >
                  Lesson FAQs ({lesson.faqs.length})
                </a>
              </li>
            </ul>
          </div>

          {/* Related Web Articles */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-amber" />
              <h2 className="text-sm font-black uppercase tracking-wider text-navy">
                Related Web Articles
              </h2>
            </div>
            <div className="space-y-4">
              {relatedArticles.map((art) => (
                <SmartLink
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="group block p-3 rounded-2xl bg-gray-50 hover:bg-amber/10 border border-gray-100 transition-all"
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber block mb-1">
                    {art.category} · {art.readMinutes} min read
                  </span>
                  <h3 className="text-sm font-bold text-navy group-hover:text-amber leading-snug transition-colors">
                    {art.title}
                  </h3>
                </SmartLink>
              ))}
              <SmartLink
                to="/articles"
                className="inline-flex items-center text-xs font-bold text-amber hover:underline pt-1"
              >
                Browse all 12 Web Articles <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </SmartLink>
            </div>
          </div>

          {/* Help box */}
          <div className="bg-navy text-white rounded-3xl p-6">
            <p className="text-amber text-xs font-black uppercase tracking-widest mb-2">
              Zero Pressure Help
            </p>
            <h2 className="text-lg font-bold mb-2">
              Want a QP specialist to check your plan?
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed mb-5">
              Education is always free. When you want filing support, QP publishes
              every processing fee transparently—and Circle Network waives most
              schedule fees. Government fees are separate.
            </p>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="w-full bg-amber text-navy font-black py-3 px-4 rounded-xl hover:bg-amber/90 transition-colors text-sm"
              >
                Request Free Consultation
              </button>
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

      {/* Clickable Short-Tail & Long-Tail Keywords + External Web Articles */}
      <div className="mt-14">
        <KeywordClusterSection
          heading={`Keywords & Connected Web Articles for Lesson ${lesson.number}`}
          subheading="Click any short-tail keyword or long-tail search topic to jump straight into our full companion web article or primary federal reference."
          shortKeywords={lesson.shortKeywords}
          longKeywords={lesson.longKeywords}
          externalArticles={lesson.externalArticles}
          currentPath={currentPath}
        />
      </div>

      {/* Strong Rich FAQs */}
      <div className="mt-8">
        <RichFaqSection
          heading={`Lesson ${lesson.number} — Frequently Asked Questions`}
          subheading={`Detailed answers on "${lesson.title.toLowerCase()}" for new and active motor carriers.`}
          faqs={lesson.faqs}
          currentPath={currentPath}
        />
      </div>

      {/* Prev / Next Lesson Cards */}
      <nav
        aria-label="Lesson navigation"
        className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {prev ? (
          <SmartLink
            to={`/university/${prev.slug}`}
            className="p-6 rounded-3xl border border-gray-200 hover:border-amber bg-white transition-all group flex items-center gap-4"
          >
            <ArrowLeft className="w-5 h-5 text-amber flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                Previous · Lesson {prev.number}
              </span>
              <span className="font-bold text-navy group-hover:text-amber transition-colors">
                {prev.title}
              </span>
            </div>
          </SmartLink>
        ) : (
          <SmartLink
            to="/university"
            className="p-6 rounded-3xl border border-gray-200 hover:border-amber bg-white transition-all group flex items-center gap-4"
          >
            <ArrowLeft className="w-5 h-5 text-amber flex-shrink-0" />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                Curriculum Overview
              </span>
              <span className="font-bold text-navy group-hover:text-amber transition-colors">
                All 10 University Lessons
              </span>
            </div>
          </SmartLink>
        )}

        {next ? (
          <SmartLink
            to={`/university/${next.slug}`}
            className="p-6 rounded-3xl border border-gray-200 hover:border-amber bg-white transition-all group flex items-center justify-between gap-4 text-right"
          >
            <div className="ml-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                Next · Lesson {next.number}
              </span>
              <span className="font-bold text-navy group-hover:text-amber transition-colors">
                {next.title}
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-amber flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </SmartLink>
        ) : (
          <SmartLink
            to="/free-authority-setup"
            className="p-6 rounded-3xl border border-navy bg-navy text-white transition-all group flex items-center justify-between gap-4 text-right"
          >
            <div className="ml-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-amber block">
                Ready for Pricing & Setup?
              </span>
              <span className="font-bold text-white">
                See Full QP Processing Fee Schedule
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-amber flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </SmartLink>
        )}
      </nav>
    </article>
  );
}
