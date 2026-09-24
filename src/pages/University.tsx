import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Fuel,
  Rocket,
  Route,
  Wrench,
  Youtube,
} from "lucide-react";
import { BRAND, LESSON_CATEGORIES, type View } from "../brand";

/**
 * University page (Handbook Steps 29 + 34).
 *
 * Four categories matching the YouTube playlists (Before Applying, Getting
 * Ready, First Load, Running Your Company) with the first lesson
 * descriptions. Per Step 29: videos are embedded only once approved — no
 * fake lessons, no placeholder video players, no invented testimonials.
 * Social handles are not published until they're reserved and recorded.
 */
const CATEGORY_ICONS = [Rocket, BookOpen, Route, Wrench];

export default function University({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-14">
        <p className="text-amber font-bold text-sm uppercase tracking-widest mb-3">
          {BRAND.name}
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-navy mb-6 leading-tight">
          The lesson library
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          Short, practical lessons on the paperwork and business side of trucking —
          organized the way you'll actually live it: deciding, preparing, rolling,
          and running the company.
        </p>
        <div className="bg-amber/10 border border-amber/20 rounded-2xl p-4 text-sm text-navy/80 leading-relaxed flex items-start space-x-3">
          <Clapperboard className="w-5 h-5 text-amber mt-0.5 flex-shrink-0" />
          <p>
            The first lessons are in production now and will publish to our YouTube
            channel — with highlights on Facebook, Instagram and TikTok — as each
            one is recorded and approved. This page lists what's coming first, so
            you know exactly what to subscribe for.
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-14">
        {LESSON_CATEGORIES.map((category, ci) => {
          const Icon = CATEGORY_ICONS[ci] ?? BookOpen;
          return (
            <section key={category.id}>
              <div className="flex items-center space-x-4 mb-2">
                <div className="w-11 h-11 rounded-2xl bg-navy flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy">{category.title}</h2>
                  <p className="text-sm text-gray-500">{category.intro}</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.lessons.map((lesson, li) => (
                  <motion.article
                    key={lesson.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: li * 0.05 }}
                    className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col"
                  >
                    <span className="inline-flex items-center text-[10px] font-black uppercase tracking-widest text-amber bg-amber/10 px-3 py-1 rounded-full mb-4 self-start">
                      Lesson {ci + 1}.{li + 1} · In production
                    </span>
                    <h3 className="font-bold text-navy mb-2 leading-snug">
                      {lesson.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">
                      {lesson.description}
                    </p>
                  </motion.article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Subscribe CTA */}
      <div className="mt-16 bg-navy rounded-3xl p-8 md:p-12 text-white">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="lg:w-2/3">
            <Youtube className="w-10 h-10 text-amber mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Learn first, decide later
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Every lesson is free — no course to buy, no upsell hidden in episode
              three. Watch the Before Applying lessons before you spend a dollar on
              anything, then decide whether you want {BRAND.parent} to handle the
              paperwork or do it yourself.
            </p>
            <button
              onClick={() => onNavigate("setup")}
              className="bg-amber text-navy font-black py-3 px-6 rounded-xl hover:bg-amber/90 transition-all transform hover:scale-105 flex items-center space-x-2"
            >
              <span>See what setup really costs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:w-1/3 bg-white/10 border border-white/20 rounded-2xl p-6">
            <Fuel className="w-8 h-8 text-amber mb-3" />
            <h3 className="font-bold mb-2">Prefer to just ask?</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Call{" "}
              <a href={`tel:${BRAND.phoneTel}`} className="text-amber font-bold hover:underline">
                {BRAND.phoneDisplay}
              </a>{" "}
              ({BRAND.phoneAltDisplay}) or email{" "}
              <a href={`mailto:${BRAND.email}`} className="text-amber font-bold hover:underline">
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
