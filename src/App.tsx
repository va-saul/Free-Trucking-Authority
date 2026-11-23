import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { GraduationCap, Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useState, useEffect } from "react";
import { BRAND, type View } from "./brand";
import {
  navigateTo,
  parseRoute,
  subscribeToNavigation,
  viewToPath,
} from "./router";
import { applySeoToDocument, getRouteSeo } from "./seo";
import SmartLink from "./components/SmartLink";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import BoxAuthority from "./pages/BoxAuthority";
import About from "./pages/About";
import { CartProvider, useCart } from "./shop/Cart";
import AuthorityPage from "./pages/AuthorityPage";
import FreeAuthoritySetup from "./pages/FreeAuthoritySetup";
import AuthorityAging from "./pages/AuthorityAging";
import CircleNetwork from "./pages/CircleNetwork";
import University from "./pages/University";
import LessonDetail from "./pages/LessonDetail";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import AlreadyApplied from "./pages/AlreadyApplied";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./components/PrivacyPolicy";
import OfferTerms from "./components/OfferTerms";
import SocialLinks from "./components/SocialLinks";

const NAV_ITEMS: { label: string; view: View; path: string }[] = [
  { label: "Home", view: "home", path: "/" },
  { label: "Free Authority Setup", view: "setup", path: "/free-authority-setup" },
  { label: "Authority Aging", view: "authority-aging", path: "/authority-aging-setup" },
  { label: "Circle Network", view: "circle", path: "/circle-network" },
  { label: "University", view: "university", path: "/university" },
  { label: "Articles", view: "articles", path: "/articles" },
  { label: "Already Applied", view: "already-applied", path: "/already-applied" },
  { label: "Contact", view: "contact", path: "/contact" },
  { label: "About Us", view: "about", path: "/about" },
];

export default function App({ initialPath }: { initialPath?: string } = {}) {
  return <CartProvider><AppContent initialPath={initialPath} /></CartProvider>;
}

function AppContent({ initialPath }: { initialPath?: string }) {
  const { ids: cartIds } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return initialPath;
    if (typeof window !== "undefined") return window.location.pathname;
    return "/";
  });

  const route = parseRoute(currentPath);
  const view = route.view;

  useEffect(() => {
    applySeoToDocument(getRouteSeo(route));
  }, [route.path]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      setIsMenuOpen(false);
    };
    const unsub = subscribeToNavigation((nextPath) => {
      setCurrentPath(nextPath);
      setIsMenuOpen(false);
    });

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      unsub();
    };
  }, []);

  const navigate = (next: View) => {
    setIsMenuOpen(false);
    navigateTo(viewToPath(next));
  };

  const isSSR = typeof window === "undefined";

  return (
    <MotionConfig reducedMotion={isSSR ? "always" : "user"}>
      <div className="min-h-screen bg-white font-sans text-navy selection:bg-amber/30">
        {/* Navigation */}
        <header>
          <nav
            aria-label="Primary navigation"
            className={`fixed top-0 w-full z-50 bg-white shadow-md py-2 ${view === "home" ? "home-nav" : ""}`}
          >
            <div className="site-nav-container mx-auto px-3 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16 gap-2">
                <div className="flex items-center shrink-0">
                  <SmartLink
                    to="/"
                    className="site-brand flex items-center text-left"
                  >
                    <span
                      className="site-brand-icon w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0"
                    >
                      <GraduationCap className="w-5 h-5 text-navy" />
                    </span>
                    <span>
                      <span
                        className="site-brand-title block font-bold leading-tight text-navy"
                      >
                        Trucking Authority{" "}
                        <span className="text-amber">University</span>
                      </span>
                      <span
                        className="site-brand-subtitle block font-bold uppercase tracking-widest text-navy/50"
                      >
                        Powered by {BRAND.parent}
                      </span>
                    </span>
                  </SmartLink>
                </div>

                {/* Desktop nav */}
                <div className="hidden 2xl:flex items-center space-x-4 shrink-0">
                  <div className="flex space-x-3 xl:space-x-4">
                    {NAV_ITEMS.slice(1).map((item) => (
                      <SmartLink
                        key={item.view}
                        to={item.path}
                        className={`text-sm font-medium hover:text-amber transition-colors whitespace-nowrap text-navy ${view === item.view ? "text-amber font-bold" : ""}`}
                      >
                        {item.label}
                      </SmartLink>
                    ))}
                  </div>
                  <div className="flex items-center space-x-4 border-l border-gray-300 pl-5">
                    <a
                      href={`tel:${BRAND.phoneTel}`}
                      className="flex items-center space-x-2 hover:text-amber transition-colors whitespace-nowrap text-navy"
                    >
                      <Phone className="w-4 h-4 text-amber" />
                      <span className="text-sm font-bold">{BRAND.phoneDisplay}</span>
                    </a>
                    <SmartLink
                      to="/contact"
                      className="bg-amber hover:bg-amber/90 text-navy font-bold py-2 px-4 rounded-lg transition-transform active:scale-95 whitespace-nowrap"
                    >
                      Request Help
                    </SmartLink>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                <SmartLink to="/cart" className="cart-nav-link" aria-label={`Cart, ${cartIds.length} items`}>
                  <ShoppingCart className="w-5 h-5" aria-hidden="true" /><span>Cart</span><span className="cart-count">{cartIds.length}</span>
                </SmartLink>
                {/* Mobile menu button */}
                <div className="2xl:hidden flex items-center">
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="text-navy p-2"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                  >
                    {isMenuOpen ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Menu className="w-6 h-6" />
                    )}
                  </button>
                </div>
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
                  id="mobile-navigation"
                  className="mobile-navigation 2xl:hidden bg-white border-b border-gray-100"
                >
                  <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {NAV_ITEMS.map((item) => (
                      <SmartLink
                        key={item.view}
                        to={item.path}
                        className={`block w-full text-left px-3 py-2 text-base font-medium hover:bg-gray-50 hover:text-amber ${
                          view === item.view ? "text-amber font-bold" : "text-navy"
                        }`}
                      >
                        {item.label}
                      </SmartLink>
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
                      <SmartLink
                        to="/contact"
                        className="block text-center w-full bg-amber text-navy font-bold py-3 px-4 rounded-lg"
                      >
                        Request Help
                      </SmartLink>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        </header>

        {/* Main */}
        <main className={view !== "home" ? "pt-24" : ""}>
          <AnimatePresence mode="wait">
            <motion.div
              key={route.path}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {route.kind === "home" ? (
                <Home onNavigate={navigate} />
              ) : route.kind === "cart" ? (
                <CartPage />
              ) : route.kind === "checkout" ? (
                <CheckoutPage />
              ) : route.kind === "box-authority" ? (
                <BoxAuthority />
              ) : route.kind === "about" ? (
                <About />
              ) : route.kind === "semi-authority" || route.kind === "hot-shot-authority" ? (
                <AuthorityPage kind={route.kind} onNavigate={navigate} />
              ) : route.kind === "setup" ? (
                <FreeAuthoritySetup onNavigate={navigate} />
              ) : route.kind === "authority-aging" ? (
                <AuthorityAging onNavigate={navigate} />
              ) : route.kind === "circle" ? (
                <CircleNetwork onNavigate={navigate} />
              ) : route.kind === "university" ? (
                <University onNavigate={navigate} />
              ) : route.kind === "lesson" ? (
                <LessonDetail slug={route.slug} onNavigate={navigate} />
              ) : route.kind === "articles" ? (
                <Articles onNavigate={navigate} />
              ) : route.kind === "article" ? (
                <ArticleDetail slug={route.slug} onNavigate={navigate} />
              ) : route.kind === "already-applied" ? (
                <AlreadyApplied onNavigate={navigate} />
              ) : route.kind === "contact" ? (
                <Contact onNavigate={navigate} />
              ) : route.kind === "privacy" ? (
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
              <div className="lg:col-span-2">
                <div className="flex items-center space-x-2 mb-5">
                  <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-amber" />
                  </span>
                  <span className="text-xl font-bold">
                    Trucking Authority{" "}
                    <span className="text-amber">University</span>
                  </span>
                </div>
                <p className="text-gray-400 mb-5 max-w-sm text-sm leading-relaxed">
                  Free education for prospective and current authority owners — how
                  to start and run the paperwork and business side of a trucking
                  company. Powered by {BRAND.parent}.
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
                <div className="mt-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-amber">
                    Follow Us
                  </p>
                  <SocialLinks />
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-5 text-amber uppercase text-xs tracking-widest">
                  Learn Free
                </h4>
                <ul className="space-y-2.5 text-gray-400 text-sm">
                  <li>
                    <SmartLink
                      to="/university"
                      className="hover:text-white transition-colors"
                    >
                      University Lesson Library
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/articles"
                      className="hover:text-white transition-colors"
                    >
                      All Web Articles (16)
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/already-applied"
                      className="hover:text-white transition-colors"
                    >
                      USDOT / MC Readiness Check
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/#rich-faq-heading"
                      className="hover:text-white transition-colors"
                    >
                      Carrier FAQs
                    </SmartLink>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-5 text-amber uppercase text-xs tracking-widest">
                  Top Guides
                </h4>
                <ul className="space-y-2.5 text-gray-400 text-sm">
                  <li>
                    <SmartLink
                      to="/articles/how-to-get-trucking-authority"
                      className="hover:text-white transition-colors"
                    >
                      How to Get Authority
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/articles/usdot-vs-mc-number-guide"
                      className="hover:text-white transition-colors"
                    >
                      USDOT vs. MC Number
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/articles/boc-3-process-agent-filing-guide"
                      className="hover:text-white transition-colors"
                    >
                      BOC-3 Process Agents
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/articles/ifta-and-irp-plates-guide"
                      className="hover:text-white transition-colors"
                    >
                      IFTA & IRP Plates Guide
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/articles/new-entrant-dot-safety-audit-checklist"
                      className="hover:text-white transition-colors"
                    >
                      New Entrant Safety Audit
                    </SmartLink>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-5 text-amber uppercase text-xs tracking-widest">
                  The Offer
                </h4>
                <ul className="space-y-2.5 text-gray-400 text-sm">
                  <li>
                    <SmartLink
                      to="/free-authority-setup"
                      className="hover:text-white transition-colors"
                    >
                      Processing Fee Schedule
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/authority-aging-setup"
                      className="hover:text-white transition-colors"
                    >
                      Authority Aging Setup ($500)
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/circle-network"
                      className="hover:text-white transition-colors"
                    >
                      Circle Network
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/contact"
                      className="hover:text-white transition-colors"
                    >
                      Request Help
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/offer-terms"
                      className="hover:text-white transition-colors"
                    >
                      Offer Terms
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink
                      to="/privacy-policy"
                      className="hover:text-white transition-colors"
                    >
                      Privacy Policy
                    </SmartLink>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 text-center space-y-4">
              <p className="text-gray-500 text-xs">
                © {new Date().getFullYear()} {BRAND.parent}. {BRAND.name} is the
                free education program of {BRAND.parent}.
              </p>
              <p className="text-gray-600 text-[10px] max-w-4xl mx-auto leading-relaxed italic">
                Disclaimer: {BRAND.parent} is a private third-party provider
                offering services for a fee. We are not affiliated with any
                government authority such as USDOT or FMCSA, and you may file
                documents directly with the relevant agencies. Government fees are
                separate from QP processing fees. QP processing fees are discounted
                for factoring or insurance clients and waived for Circle Network
                members on most services.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
