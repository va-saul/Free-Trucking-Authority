import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageSquare, CheckCircle2, FileText, ShieldCheck, Truck, ClipboardCheck, MapPin, Users, AlertCircle, ArrowRight, Menu, X, Search, Mail, ExternalLink } from "lucide-react";
import { useState, useEffect, lazy, Suspense } from "react";
import { useRoute, navigate, useScrollToSection } from "./lib/router";
import { site } from "./config/site";
import CategoryInfo, { InfoCategory } from "./components/CategoryInfo";
import { OperatingAuthority } from "./components/OperatingAuthority";
import SafetyAudit from "./components/SafetyAudit";
import BottomNav from "./components/BottomNav";

// Forms and legal pages are code-split so the home page stays light on mobile.
const USDOTForm = lazy(() => import("./components/forms/USDOTForm"));
const UCRForm = lazy(() => import("./components/forms/UCRForm"));
const MCS150Form = lazy(() => import("./components/forms/MCS150Form"));
const BOC3Form = lazy(() => import("./components/forms/BOC3Form"));
const OperatingAuthorityForm = lazy(() => import("./components/forms/OperatingAuthorityForm"));
const CANumberForm = lazy(() => import("./components/forms/CANumberForm"));
const ClearinghouseForm = lazy(() => import("./components/forms/ClearinghouseForm"));
const SafetyAuditForm = lazy(() => import("./components/forms/SafetyAuditForm"));
const QuickRequestForm = lazy(() => import("./components/forms/QuickRequestForm"));
const StatusCheck = lazy(() => import("./components/StatusCheck"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./components/TermsAndConditions"));
const AdminDashboard = lazy(() => import("./components/AdminDashboard"));

const CATEGORIES: InfoCategory[] = ["dot-number", "ucr", "mcs-150", "boc-3", "clearinghouse", "ca-number", "safety-audit"];

/** Where the "Start registration" button on each info page goes. */
const APPLY_ROUTE: Record<InfoCategory, string> = {
  "dot-number": "/usdot/apply",
  ucr: "/ucr/apply",
  "mcs-150": "/mcs-150/apply",
  "boc-3": "/boc-3/apply",
  clearinghouse: "/clearinghouse/apply",
  "ca-number": "/ca-number/apply",
  "safety-audit": "/safety-audit",
};

const PAGE_TITLES: Record<string, string> = {
  "": "DOT & FMCSA Filing Services",
  info: "Service Details",
  usdot: "USDOT Number Registration",
  ucr: "UCR Registration",
  "mcs-150": "MCS-150 Biennial Update",
  "boc-3": "BOC-3 Process Agent",
  "operating-authority": "Operating Authority (MC Number)",
  "ca-number": "California CA Number",
  clearinghouse: "Drug & Alcohol Clearinghouse",
  "safety-audit": "DOT Safety Audit Help",
  request: "Quick Request",
  status: "Check Application Status",
  admin: "Team Dashboard",
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
};

function Loading() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-amber border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const route = useRoute();
  const scrollTo = useScrollToSection();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = route.path === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    const t = PAGE_TITLES[route.segments[0] || ""] || site.name;
    document.title = isHome ? `${site.name} | ${t}` : `${t} | ${site.name}`;
  }, [route.path, isHome]);

  const openChat = () => {
    if (site.chatUrl) window.open(site.chatUrl, "_blank", "noopener");
    else navigate("/request/question");
  };

  const goInfo = (c: InfoCategory) => navigate(`/info/${c}`);

  const services = [
    { icon: <Truck className="w-7 h-7 sm:w-8 sm:h-8 text-amber" />, title: "New DOT / MC Number", description: "Required to start a commercial transportation business. We handle the FMCSA paperwork for you.", action: () => goInfo("dot-number") },
    { icon: <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 text-amber" />, title: "UCR Registration", description: "Annual Unified Carrier Registration – fees set by fleet size. Stay legal across state lines.", action: () => goInfo("ucr") },
    { icon: <FileText className="w-7 h-7 sm:w-8 sm:h-8 text-amber" />, title: "MCS-150 Biennial Update", description: "Update your USDOT record every two years – or after any address, name or fleet change.", action: () => goInfo("mcs-150") },
    { icon: <Users className="w-7 h-7 sm:w-8 sm:h-8 text-amber" />, title: "BOC-3 Process Agents", description: "Blanket process agent designation in all 50 states. Required before authority activates.", action: () => goInfo("boc-3") },
    { icon: <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-amber" />, title: "Operating Authority", description: "New MC number, reinstatement, or adding broker / freight forwarder authority.", action: () => navigate("/operating-authority") },
    { icon: <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-amber" />, title: "California (CA) Number", description: "CHP CA number and DMV Motor Carrier Permit for operating inside California.", action: () => goInfo("ca-number") },
    { icon: <ClipboardCheck className="w-7 h-7 sm:w-8 sm:h-8 text-amber" />, title: "FMCSA Clearinghouse", description: "Employer & driver registration, queries and C/TPA designation for CDL operations.", action: () => goInfo("clearinghouse") },
    { icon: <AlertCircle className="w-7 h-7 sm:w-8 sm:h-8 text-amber" />, title: "Safety Audit Help", description: "New entrant audits, compliance reviews, corrective action plans and rating upgrades.", action: () => goInfo("safety-audit") },
  ];

  const complianceItems: { name: string; cat: InfoCategory }[] = [
    { name: "MCS-150 Biennial Update", cat: "mcs-150" },
    { name: "UCR – Unified Carrier Registration", cat: "ucr" },
    { name: "BOC-3 – Process Agents", cat: "boc-3" },
    { name: "Drug & Alcohol Clearinghouse", cat: "clearinghouse" },
    { name: "Safety Audit & Compliance Reviews", cat: "safety-audit" },
    { name: "California CA# / MCP", cat: "ca-number" },
  ];

  const auditTypes = ["New Entrant Audits", "DOT Compliance Reviews", "Focused Reviews", "Corrective Action Plan", "Rating Upgrade"];

  const requestItems = [
    { title: "Free Compliance Check", desc: "Verify your current standing", to: "/request/compliance-check" },
    { title: "USDOT PIN Request", desc: "Recover your FMCSA PIN", to: "/request/usdot-pin" },
    { title: "Authority Letter", desc: "Official proof of authority", to: "/request/authority-letter" },
    { title: "UCR Receipt Copy", desc: "Duplicate registration proof", to: "/request/ucr-copy" },
  ];

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Services", id: "get-started" },
    { label: "Compliance", id: "compliance" },
    { label: "Requests", id: "request" },
    { label: "Contact", id: "contact" },
  ];

  const renderHome = () => (
    <>
      {/* Hero */}
      <section id="home" className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32 bg-navy overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=2000" alt="" className="w-full h-full object-cover" loading="eager" referrerPolicy="no-referrer" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white leading-tight mb-5 sm:mb-6">
              We Keep Your Trucking <br className="hidden sm:block" />
              <span className="text-amber">Business On The Road</span>
            </h1>
            <p className="text-base sm:text-xl text-gray-300 mb-8 sm:mb-10 leading-relaxed">
              Fast, reliable DOT & FMCSA filing services for owner-operators and carriers. Focus on driving, we'll handle the compliance. Get a <strong>free compliance check</strong> today to ensure your authority is in good standing.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button onClick={() => goInfo("dot-number")} className="bg-amber hover:bg-amber/90 text-navy font-bold py-4 px-8 rounded-xl text-center transition-all transform hover:scale-105">
                Get Started
              </button>
              <button onClick={() => navigate("/request/compliance-check")} className="border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl text-center transition-all">
                Free Compliance Check
              </button>
            </div>
            <div className="mt-10 sm:mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-400 text-sm">
              {["Filing specialists", "Same-day filings", "Real people, real support"].map((t) => (
                <div key={t} className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-amber" /><span>{t}</span></div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="get-started" className="py-16 sm:py-24 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Our Services</h2>
            <div className="w-20 h-1 bg-amber mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to launch and maintain your trucking business compliance in one place. Every service starts with a <strong>free carrier lookup</strong> and a clear list of what we need from you.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
            {services.map((service) => (
              <motion.button
                key={service.title}
                whileHover={{ y: -6 }}
                onClick={service.action}
                className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group text-left flex sm:block items-start gap-4"
              >
                <div className="sm:mb-6 p-3 bg-gray-50 rounded-xl inline-block group-hover:bg-amber/10 transition-colors flex-shrink-0">{service.icon}</div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-navy mb-1.5 sm:mb-3">{service.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-6 line-clamp-3">{service.description}</p>
                  <span className="text-amber font-bold flex items-center text-sm sm:text-base">View Details <ArrowRight className="w-4 h-4 ml-2" /></span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section id="compliance" className="py-16 sm:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">Compliance Services</h2>
              <p className="text-gray-600 mb-8 text-base sm:text-lg">
                Staying compliant is a full-time job. We handle the complex FMCSA regulations so you can focus on your fleet. Take advantage of our <strong>free status verification</strong> to stay ahead of inspectors.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {complianceItems.map((item) => (
                  <button key={item.name} onClick={() => goInfo(item.cat)} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-amber transition-all text-left">
                    <CheckCircle2 className="w-5 h-5 text-amber flex-shrink-0" />
                    <span className="font-medium text-navy text-sm sm:text-base">{item.name}</span>
                  </button>
                ))}
              </div>
              <button onClick={() => navigate("/request/compliance-check")} className="mt-8 sm:mt-10 w-full sm:w-auto bg-navy text-white font-bold py-4 px-8 rounded-xl hover:bg-navy/90 transition-all">
                Get a Free Compliance Check
              </button>
            </div>
            <div className="lg:w-1/2 relative w-full">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000" alt="Logistics paperwork" className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-amber p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-navy font-black text-4xl">8</p>
                <p className="text-navy/80 font-bold uppercase text-xs tracking-widest">Filing services, one team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audit */}
      <section className="py-16 sm:py-24 bg-navy text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="lg:w-1/2 order-2 lg:order-1 w-full">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img src="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=1000" alt="Professional audit" className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Need Help With Audits?</h2>
              <p className="text-gray-300 mb-8 text-base sm:text-lg leading-relaxed">
                Sooner or later you will face a DOT audit – the real question is whether you'll pass it. We provide a <strong>free audit readiness assessment</strong> to identify red flags before the FMCSA does.
              </p>
              <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                {auditTypes.map((type) => (
                  <li key={type} className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-amber/20 flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-amber"></div></div>
                    <span className="text-base sm:text-lg text-gray-200">{type}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => goInfo("safety-audit")} className="w-full sm:w-auto bg-amber text-navy font-bold py-4 px-10 rounded-xl hover:bg-amber/90 transition-all transform hover:scale-105">
                View Audit Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick requests */}
      <section id="request" className="py-16 sm:py-24 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Quick Requests</h2>
            <p className="text-gray-600">Need something specific? Request it here and get it delivered to your inbox.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {requestItems.map((item) => (
              <button key={item.title} onClick={() => navigate(item.to)} className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-amber transition-all text-left group">
                <h4 className="font-bold text-navy mb-1.5 sm:mb-2 group-hover:text-amber transition-colors">{item.title}</h4>
                <p className="text-sm text-gray-500 mb-3 sm:mb-4">{item.desc}</p>
                <div className="flex items-center text-xs font-bold text-navy/60 uppercase tracking-wider">Request Now <ArrowRight className="w-3 h-3 ml-1" /></div>
              </button>
            ))}
          </div>
          <div className="text-center mt-8">
            <button onClick={() => navigate("/status")} className="inline-flex items-center gap-2 text-navy font-bold hover:text-amber transition-colors">
              <Search className="w-4 h-4" /> Already applied? Check your application status
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-12 sm:py-16 bg-amber scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-left">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-navy mb-2">Have Questions? We're Here to Help.</h2>
              <p className="text-navy/70 font-bold">{site.hours}</p>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 mt-3 justify-center md:justify-start text-navy font-bold">
                <a href={site.phoneHref} className="flex items-center justify-center gap-2"><Phone className="w-4 h-4" /> {site.phone}</a>
                <a href={`mailto:${site.email}`} className="flex items-center justify-center gap-2"><Mail className="w-4 h-4" /> {site.email}</a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full md:w-auto">
              <button onClick={openChat} className="bg-navy text-white font-bold py-4 px-8 rounded-xl hover:bg-navy/90 transition-all flex items-center justify-center space-x-2">
                <MessageSquare className="w-5 h-5" /><span>Chat with an Agent</span>
              </button>
              <button onClick={() => navigate("/request/question")} className="bg-white text-navy font-bold py-4 px-8 rounded-xl hover:bg-gray-100 transition-all">
                Send a Message
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const renderRoute = () => {
    const [root, second] = route.segments;
    const dot = route.query.get("dot") || "";
    const back = () => window.history.length > 1 ? window.history.back() : navigate("/");

    switch (root) {
      case undefined:
        return renderHome();
      case "info": {
        const cat = CATEGORIES.includes(second as InfoCategory) ? (second as InfoCategory) : "dot-number";
        return <CategoryInfo category={cat} onBack={() => navigate("/")} onStart={() => navigate(APPLY_ROUTE[cat])} />;
      }
      case "usdot":
        return <USDOTForm onExit={() => navigate("/info/dot-number")} />;
      case "ucr":
        return <UCRForm onExit={() => navigate("/info/ucr")} prefilledDot={dot} />;
      case "mcs-150":
        return <MCS150Form onExit={() => navigate("/info/mcs-150")} prefilledDot={dot} />;
      case "boc-3":
        return <BOC3Form onExit={() => navigate("/info/boc-3")} prefilledDot={dot} />;
      case "operating-authority":
        if (second === "apply") return <OperatingAuthorityForm onExit={() => navigate("/operating-authority")} prefilledDot={dot} />;
        return (
          <OperatingAuthority
            onBack={() => navigate("/")}
            onStart={(d) => navigate(`/operating-authority/apply?dot=${encodeURIComponent(d)}`)}
            onNoDot={() => navigate("/operating-authority/apply")}
            initialDot={dot}
          />
        );
      case "ca-number":
        return <CANumberForm onExit={() => navigate("/info/ca-number")} />;
      case "clearinghouse":
        return <ClearinghouseForm onExit={() => navigate("/info/clearinghouse")} />;
      case "safety-audit":
        if (second === "apply") return <SafetyAuditForm onExit={() => navigate("/safety-audit")} prefilledDot={dot} />;
        return <SafetyAudit onBack={() => navigate("/info/safety-audit")} onStart={(d) => navigate(`/safety-audit/apply${d ? `?dot=${encodeURIComponent(d)}` : ""}`)} />;
      case "request":
        return <QuickRequestForm onExit={back} initialType={second || ""} />;
      case "status":
        return <StatusCheck onBack={back} />;
      case "admin":
        return <AdminDashboard />;
      case "privacy":
        return <PrivacyPolicy onBack={back} />;
      case "terms":
        return <TermsAndConditions onBack={back} />;
      default:
        return (
          <div className="max-w-xl mx-auto px-4 py-24 text-center">
            <h1 className="text-4xl font-black text-navy mb-3">Page not found</h1>
            <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has moved.</p>
            <button onClick={() => navigate("/")} className="bg-navy text-white font-bold py-3 px-8 rounded-xl">Back to home</button>
          </div>
        );
    }
  };

  const light = scrolled || !isHome;

  return (
    <div className="min-h-screen bg-white font-sans text-navy selection:bg-amber/30 pb-20 md:pb-0">
      {/* Top nav */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${light ? "bg-white shadow-md py-1 sm:py-2" : "bg-navy/90 backdrop-blur-sm py-2 sm:py-4"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <button onClick={() => navigate("/")} className="flex flex-col items-start leading-none">
              <span className={`text-lg sm:text-2xl font-bold ${light ? "text-navy" : "text-white"}`}>
                Free <span className="text-amber">Trucking</span> Authority
              </span>
              <span className={`text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-bold mt-0.5 ${light ? "text-navy/50" : "text-white/60"}`}>by {site.parent.name}</span>
            </button>

            {/* Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-6">
                {navLinks.map((item) => (
                  <button key={item.id} onClick={() => scrollTo(item.id)} className={`text-sm font-medium hover:text-amber transition-colors ${light ? "text-navy" : "text-white"}`}>
                    {item.label}
                  </button>
                ))}
                <button onClick={() => navigate("/status")} className={`text-sm font-medium hover:text-amber transition-colors ${light ? "text-navy" : "text-white"}`}>Status</button>
              </div>
              <div className="flex items-center space-x-4 border-l border-gray-300/40 pl-6">
                <a href={site.phoneHref} className={`flex items-center space-x-2 ${light ? "text-navy" : "text-white"}`}>
                  <Phone className="w-4 h-4 text-amber" />
                  <span className="text-sm font-bold">{site.phone}</span>
                </a>
                <button onClick={openChat} className="bg-amber hover:bg-amber/90 text-navy font-bold py-2 px-4 rounded-lg flex items-center space-x-2 transition-transform active:scale-95">
                  <MessageSquare className="w-4 h-4" /><span>Chat with an Agent</span>
                </button>
              </div>
            </div>

            {/* Mobile: phone + menu */}
            <div className="md:hidden flex items-center gap-1">
              <a href={site.phoneHref} className={`p-2 ${light ? "text-navy" : "text-white"}`} aria-label="Call us"><Phone className="w-5 h-5 text-amber" /></a>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`${light ? "text-navy" : "text-white"} p-2`} aria-label="Menu" aria-expanded={isMenuOpen}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white border-b border-gray-100 overflow-hidden shadow-lg">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navLinks.map((item) => (
                  <button key={item.id} onClick={() => { setIsMenuOpen(false); scrollTo(item.id); }} className="block w-full text-left px-3 py-2.5 text-base font-medium text-navy hover:bg-gray-50 hover:text-amber rounded-lg">
                    {item.label}
                  </button>
                ))}
                <button onClick={() => { setIsMenuOpen(false); navigate("/status"); }} className="block w-full text-left px-3 py-2.5 text-base font-medium text-navy hover:bg-gray-50 hover:text-amber rounded-lg">Check Status</button>
                <a href={site.parent.url} target="_blank" rel="noopener" className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-gray-500 hover:text-navy">
                  {site.parent.name} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className={isHome ? "" : "pt-16 sm:pt-20"}>
        <AnimatePresence mode="wait">
          <motion.div key={route.path} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <Suspense fallback={<Loading />}>{renderRoute()}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white pt-14 sm:pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-12 mb-12 sm:mb-16">
            <div className="col-span-2 md:col-span-3 lg:col-span-2">
              <button onClick={() => navigate("/")} className="inline-block mb-4 sm:mb-6 text-left">
                <span className="text-2xl font-bold">Free <span className="text-amber">Trucking</span> Authority</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold">A {site.parent.name} service</span>
              </button>
              <p className="text-gray-400 mb-6 max-w-sm text-sm sm:text-base">
                Your trusted partner for DOT and FMCSA compliance. We simplify the regulatory process so you can keep your wheels turning.
              </p>
              <div className="space-y-2 text-sm">
                <a href={site.phoneHref} className="flex items-center gap-2 text-gray-300 hover:text-white"><Phone className="w-4 h-4 text-amber" /> {site.phone}</a>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-gray-300 hover:text-white"><Mail className="w-4 h-4 text-amber" /> {site.email}</a>
                <a href={site.parent.url} target="_blank" rel="noopener" className="flex items-center gap-2 text-gray-300 hover:text-white"><ExternalLink className="w-4 h-4 text-amber" /> {site.parent.url.replace(/^https?:\/\//, "")}</a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4 sm:mb-6 text-amber uppercase text-xs tracking-widest">Get Started</h4>
              <ul className="space-y-3 sm:space-y-4 text-gray-400 text-sm">
                <li><button onClick={() => goInfo("dot-number")} className="hover:text-white transition-colors text-left">USDOT Number</button></li>
                <li><button onClick={() => navigate("/operating-authority")} className="hover:text-white transition-colors text-left">Operating Authority</button></li>
                <li><button onClick={() => goInfo("ca-number")} className="hover:text-white transition-colors text-left">CA Number</button></li>
                <li><button onClick={() => goInfo("clearinghouse")} className="hover:text-white transition-colors text-left">Clearinghouse</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 sm:mb-6 text-amber uppercase text-xs tracking-widest">Compliance</h4>
              <ul className="space-y-3 sm:space-y-4 text-gray-400 text-sm">
                <li><button onClick={() => goInfo("mcs-150")} className="hover:text-white transition-colors text-left">MCS-150</button></li>
                <li><button onClick={() => goInfo("ucr")} className="hover:text-white transition-colors text-left">UCR Registration</button></li>
                <li><button onClick={() => goInfo("boc-3")} className="hover:text-white transition-colors text-left">BOC-3 Form</button></li>
                <li><button onClick={() => goInfo("safety-audit")} className="hover:text-white transition-colors text-left">Safety Audit</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 sm:mb-6 text-amber uppercase text-xs tracking-widest">Help & Support</h4>
              <ul className="space-y-3 sm:space-y-4 text-gray-400 text-sm">
                <li><button onClick={() => navigate("/request/question")} className="hover:text-white transition-colors text-left">Contact Us</button></li>
                <li><button onClick={openChat} className="hover:text-white transition-colors text-left">Chat with Agent</button></li>
                <li><button onClick={() => navigate("/status")} className="hover:text-white transition-colors text-left">Application Status</button></li>
                <li><button onClick={() => navigate("/terms")} className="hover:text-white transition-colors text-left">Terms & Conditions</button></li>
                <li><button onClick={() => navigate("/privacy")} className="hover:text-white transition-colors text-left">Privacy Policy</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 sm:pt-10 border-t border-white/10 text-center">
            <p className="text-gray-500 text-xs mb-4">© {new Date().getFullYear()} {site.name} · {site.parent.name}. All Rights Reserved.</p>
            <p className="text-gray-600 text-[10px] max-w-4xl mx-auto leading-relaxed italic">
              Disclaimer: {site.name} is a private third-party provider offering filing and consulting services for a fee. We are not affiliated with, endorsed by, or acting on behalf of any government agency, including the USDOT, FMCSA, CHP or DMV. You may file directly with these agencies at no charge beyond the government's own fees. Government fees quoted are published by the respective agencies and subject to change.
            </p>
          </div>
        </div>
      </footer>

      <BottomNav onChat={openChat} />
    </div>
  );
}
