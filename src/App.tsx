import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Menu, Phone, X } from "lucide-react";
import { useState, useEffect } from "react";
import { BRAND, type View } from "./brand";
import Home from "./pages/Home";
import FreeAuthoritySetup from "./pages/FreeAuthoritySetup";
import CircleNetwork from "./pages/CircleNetwork";
import University from "./pages/University";
import AlreadyApplied from "./pages/AlreadyApplied";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./components/PrivacyPolicy";
import OfferTerms from "./components/OfferTerms";

/**
 * App shell (Handbook Steps 25–26, Step 23).
 *
 * Pages: Home, Free Authority Setup, Circle Network, University,
 * Already Applied, Contact — plus Privacy and Offer Terms in the footer.
 * Brand: Trucking Authority University, powered by QP Trucking Solutions.
 * Contact details: 833-ROAD-HOG / 833-762-3464, info@QPTrucking.com.
 */

const NAV_ITEMS: { label: string; view: View }[] = [
  { label: "Home", view: "home" },
  { label: "Free Authority Setup", view: "setup" },
  { label: "Circle Network", view: "circle" },
  { label: "University", view: "university" },
  { label: "Already Applied", view: "already-applied" },
  { label: "Contact", view: "contact" },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState<View>("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigate = (next: View) => {
    setView(next);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const solidNav = scrolled || view !== "home";

  return (
    <div className="min-h-screen bg-white font-sans text-navy selection:bg-amber/30">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          solidNav ? "bg-white shadow-md py-2" : "bg-navy/90 backdrop-blur-sm py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => navigate("home")}
                className="flex items-center space-x-2 text-left"
              >
                <span
                  className={`w-9 h-9 rounded-xl bg-navy flex items-center justify-center flex-shrink-0 ${
                    solidNav ? "" : "ring-1 ring-white/30"
                  }`}
                >
                  <GraduationCap className="w-5 h-5 text-amber" />
                </span>
                <span>
                  <span
                    className={`block text-base font-bold leading-tight ${
                      solidNav ? "text-navy" : "text-white"
                    }`}
                  >
                    Trucking Authority <span className="text-amber">University</span>
                  </span>
                  <span
                    className={`block text-[10px] font-bold uppercase tracking-widest ${
                      solidNav ? "text-navy/50" : "text-gray-400"
                    }`}
                  >
                    Powered by {BRAND.parent}
                  </span>
                </span>
              </button>
            </div>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center space-x-6">
              <div className="flex space-x-5">
                {NAV_ITEMS.slice(1).map((item) => (
                  <button
                    key={item.view}
                    onClick={() => navigate(item.view)}
                    className={`text-sm font-medium hover:text-amber transition-colors ${
                      solidNav ? "text-navy" : "text-white"
                    } ${view === item.view ? "text-amber" : ""}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center space-x-4 border-l border-gray-300 pl-6">
                <a
                  href={`tel:${BRAND.phoneTel}`}
                  className={`flex items-center space-x-2 hover:text-amber transition-colors ${
                    solidNav ? "text-navy" : "text-white"
                  }`}
                >
                  <Phone className="w-4 h-4 text-amber" />
                  <span className="text-sm font-bold">{BRAND.phoneDisplay}</span>
                </a>
                <button
                  onClick={() => navigate("contact")}
                  className="bg-amber hover:bg-amber/90 text-navy font-bold py-2 px-4 rounded-lg transition-transform active:scale-95"
                >
                  Request Help
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`${solidNav ? "text-navy" : "text-white"} p-2`}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.view}
                    onClick={() => navigate(item.view)}
                    className={`block w-full text-left px-3 py-2 text-base font-medium hover:bg-gray-50 hover:text-amber ${
                      view === item.view ? "text-amber" : "text-navy"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="px-3 py-4 border-t border-gray-100">
                  <a
                    href={`tel:${BRAND.phoneTel}`}
                    className="flex items-center space-x-2 text-navy mb-4"
                  >
                    <Phone className="w-4 h-4 text-amber" />
                    <span className="font-bold">
                      {BRAND.phoneDisplay} ({BRAND.phoneAltDisplay})
                    </span>
                  </a>
                  <button
                    onClick={() => navigate("contact")}
                    className="w-full bg-amber text-navy font-bold py-3 px-4 rounded-lg"
                  >
                    Request Help
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main */}
      <main className={view !== "home" ? "pt-24" : ""}>
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {view === "home" ? (
              <Home onNavigate={navigate} />
            ) : view === "setup" ? (
              <FreeAuthoritySetup onNavigate={navigate} />
            ) : view === "circle" ? (
              <CircleNetwork onNavigate={navigate} />
            ) : view === "university" ? (
              <University onNavigate={navigate} />
            ) : view === "already-applied" ? (
              <AlreadyApplied onNavigate={navigate} />
            ) : view === "contact" ? (
              <Contact onNavigate={navigate} />
            ) : view === "privacy" ? (
              <PrivacyPolicy onBack={() => navigate("home")} />
            ) : (
              <OfferTerms onBack={() => navigate("home")} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-5">
                <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-amber" />
                </span>
                <span className="text-xl font-bold">
                  Trucking Authority <span className="text-amber">University</span>
                </span>
              </div>
              <p className="text-gray-400 mb-5 max-w-sm text-sm leading-relaxed">
                Free education for prospective and current authority owners — how to
                start and run the paperwork and business side of a trucking company.
                Powered by {BRAND.parent}.
              </p>
              <div className="text-sm space-y-1">
                <a
                  href={`tel:${BRAND.phoneTel}`}
                  className="block font-bold hover:text-amber transition-colors"
                >
                  {BRAND.phoneDisplay} · {BRAND.phoneAltDisplay}
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="block text-gray-400 hover:text-amber transition-colors"
                >
                  {BRAND.email}
                </a>
                <p className="text-gray-500">{BRAND.hours}</p>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-5 text-amber uppercase text-xs tracking-widest">
                Learn
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <button onClick={() => navigate("university")} className="hover:text-white transition-colors">
                    Lesson Library
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("setup")} className="hover:text-white transition-colors">
                    Free Authority Setup
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("already-applied")} className="hover:text-white transition-colors">
                    Already Applied?
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("home")} className="hover:text-white transition-colors">
                    FAQs
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-5 text-amber uppercase text-xs tracking-widest">
                The Offer
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <button onClick={() => navigate("setup")} className="hover:text-white transition-colors">
                    Processing Fee Schedule
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("circle")} className="hover:text-white transition-colors">
                    Circle Network
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("contact")} className="hover:text-white transition-colors">
                    Request Help
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("offer-terms")} className="hover:text-white transition-colors">
                    Offer Terms
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate("privacy")} className="hover:text-white transition-colors">
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center space-y-4">
            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} {BRAND.parent}. {BRAND.name} is the free
              education program of {BRAND.parent}.
            </p>
            <p className="text-gray-600 text-[10px] max-w-4xl mx-auto leading-relaxed italic">
              Disclaimer: {BRAND.parent} is a private third-party provider offering
              services for a fee. We are not affiliated with any government authority
              such as USDOT or FMCSA, and you may file documents directly with the
              relevant agencies. Government fees are separate from QP processing
              fees. QP processing fees are discounted for factoring or insurance
              clients and waived for Circle Network members on most services.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
