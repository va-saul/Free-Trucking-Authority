import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  FileText, 
  ShieldCheck, 
  Truck, 
  ClipboardCheck, 
  MapPin, 
  Users, 
  AlertCircle,
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";
import RegistrationForm from "./components/RegistrationForm";
import UCRRegistrationForm from "./components/UCRRegistrationForm";
import MCS150Form from "./components/MCS150Form";
import BOC3Form from "./components/BOC3Form";
import { OperatingAuthority } from "./components/OperatingAuthority";
import { OperatingAuthorityForm } from "./components/OperatingAuthorityForm";
import CategoryInfo, { InfoCategory } from "./components/CategoryInfo";
import CANumberRegistration from "./components/CANumberRegistration";
import ClearinghouseRegistration from "./components/ClearinghouseRegistration";
import SafetyAudit from "./components/SafetyAudit";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsAndConditions from "./components/TermsAndConditions";

type View = "home" | "register" | "ucr-register" | "mcs-150-register" | "boc-3-register" | "operating-authority" | "operating-authority-form" | "ca-number-register" | "clearinghouse-register" | "safety-audit" | "category-info" | "privacy" | "terms";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState<View>("home");
  const [selectedCategory, setSelectedCategory] = useState<InfoCategory>("dot-number");
  const [prefilledDot, setPrefilledDot] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCategoryClick = (category: InfoCategory) => {
    setSelectedCategory(category);
    setView("category-info");
    window.scrollTo(0, 0);
  };

  const services = [
    {
      icon: <Truck className="w-8 h-8 text-amber" />,
      title: "New DOT / MC Number",
      description: "Required if starting a commercial transportation business. We handle the paperwork for you.",
      action: () => handleCategoryClick("dot-number")
    },
    {
      icon: <CheckCircle2 className="w-8 h-8 text-amber" />,
      title: "UCR Registration",
      description: "Verify your current status with Unified Carrier Registration and stay compliant across states.",
      action: () => handleCategoryClick("ucr")
    },
    {
      icon: <FileText className="w-8 h-8 text-amber" />,
      title: "MCS-150 Biennial Update",
      description: "Update your USDOT and operating authority records with FMCSA every two years as required.",
      action: () => handleCategoryClick("mcs-150")
    },
    {
      icon: <Users className="w-8 h-8 text-amber" />,
      title: "BOC-3 Process Agents",
      description: "Maintain current BOC-3 form with process agents for each state to receive legal documents.",
      action: () => handleCategoryClick("boc-3")
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-amber" />,
      title: "Operating Authority",
      description: "Acquire a new operating authority, reinstate or modify existing authority with ease.",
      action: () => {
        setView("operating-authority");
        window.scrollTo(0, 0);
      }
    },
    {
      icon: <MapPin className="w-8 h-8 text-amber" />,
      title: "California (CA) Number",
      description: "Get a CA# to operate as a carrier in California. MCP Required for intrastate operations.",
      action: () => handleCategoryClick("ca-number")
    },
    {
      icon: <ClipboardCheck className="w-8 h-8 text-amber" />,
      title: "FMCSA Clearinghouse",
      description: "Register with Drug & Alcohol Clearinghouse (DACH) to comply with safety regulations.",
      action: () => handleCategoryClick("clearinghouse")
    },
    {
      icon: <AlertCircle className="w-8 h-8 text-amber" />,
      title: "Safety Audit Help",
      description: "Get professional help and representation with DOT Safety audits to protect your business.",
      action: () => handleCategoryClick("safety-audit")
    }
  ];

  const complianceItems = [
    { name: "MCS-150 Biennial Update", cat: "mcs-150" },
    { name: "UCR – Unified Carrier Registration", cat: "ucr" },
    { name: "BOC-3 – Process Agents", cat: "boc-3" },
    { name: "MCSA-5889 – MC Update", cat: "dot-number" },
    { name: "Safety Audit & Compliance Reviews", cat: "safety-audit" },
    { name: "USDOT PIN Request", cat: "dot-number" }
  ];

  const auditTypes = [
    "New Entrant Audits",
    "DOT Compliance Reviews",
    "Focused Reviews",
    "Corrective Action Plan",
    "Rating Upgrade"
  ];

  const requestItems = [
    { title: "Compliance Check", desc: "Verify your current standing", cat: "safety-audit" },
    { title: "USDOT PIN Request", desc: "Get your official DOT PIN", cat: "dot-number" },
    { title: "Authority Letter", desc: "Official proof of authority", cat: "dot-number" },
    { title: "UCR Certificate Copy", desc: "Duplicate registration proof", cat: "ucr" }
  ];

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-navy overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=2000" 
            alt="Truck on highway" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              We Keep Your Trucking <br />
              <span className="text-amber">Business On The Road</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Fast, reliable DOT & FMCSA filing services for owner-operators and carriers. 
              Focus on driving, we'll handle the compliance. Get a <strong>free compliance check</strong> today to ensure your authority is in good standing.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => handleCategoryClick("dot-number")}
                className="bg-amber hover:bg-amber/90 text-navy font-bold py-4 px-8 rounded-xl text-center transition-all transform hover:scale-105"
              >
                Get Started
              </button>
              <a href="#contact" className="border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl text-center transition-all">
                Contact Us
              </a>
            </div>
            <div className="mt-12 flex items-center space-x-6 text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>FMCSA Registered</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>99% Success Rate</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber" />
                <span>24/7 Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid (Get Started) */}
      <section id="get-started" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Our Services</h2>
            <div className="w-20 h-1 bg-amber mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to launch and maintain your trucking business compliance in one place. 
              We offer <strong>free DOT number search</strong> tools and <strong>free initial consultations</strong> for all new carriers looking to start their journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
              >
                <div className="mb-6 p-3 bg-gray-50 rounded-xl inline-block group-hover:bg-amber/10 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {service.description}
                </p>
                <button 
                  onClick={service.action || (() => {})}
                  className="text-amber font-bold flex items-center hover:underline"
                >
                  View Details <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section id="compliance" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">Compliance Services</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Staying compliant is a full-time job. We handle the complex FMCSA regulations so you can focus on your fleet. 
                Take advantage of our <strong>free compliance guide</strong> and <strong>free status verification</strong> to stay ahead of inspectors.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {complianceItems.map((item, index) => (
                  <button 
                    key={index} 
                    onClick={() => handleCategoryClick(item.cat as InfoCategory)}
                    className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-amber transition-all text-left"
                  >
                    <CheckCircle2 className="w-5 h-5 text-amber flex-shrink-0" />
                    <span className="font-medium text-navy">{item.name}</span>
                  </button>
                ))}
              </div>
              <button 
                onClick={() => handleCategoryClick("safety-audit")}
                className="mt-10 bg-navy text-white font-bold py-4 px-8 rounded-xl hover:bg-navy/90 transition-all"
              >
                Explore All Compliance
              </button>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Logistics paperwork" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-amber p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-navy font-black text-4xl">10k+</p>
                <p className="text-navy/80 font-bold uppercase text-xs tracking-widest">Carriers Served</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOT Audit Section */}
      <section className="py-24 bg-navy text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Professional audit" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Need Help With Audits?</h2>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                Sooner or later you will face a DOT Audit — the real question is whether you'll successfully pass it. 
                Our DOT Compliance team is ready to assist you through every step. We provide a <strong>free audit readiness assessment</strong> to identify potential red flags before the FMCSA does.
              </p>
              <ul className="space-y-4 mb-10">
                {auditTypes.map((type, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-amber/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-amber"></div>
                    </div>
                    <span className="text-lg text-gray-200">{type}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => handleCategoryClick("safety-audit")}
                className="bg-amber text-navy font-bold py-4 px-10 rounded-xl hover:bg-amber/90 transition-all transform hover:scale-105"
              >
                View Audit Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Request Services Section */}
      <section id="request" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Quick Requests</h2>
            <p className="text-gray-600">Need something specific? Request it here and get it delivered to your inbox.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {requestItems.map((item, index) => (
              <div 
                key={index} 
                onClick={() => handleCategoryClick(item.cat as InfoCategory)}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-amber transition-all cursor-pointer group"
              >
                <h4 className="font-bold text-navy mb-2 group-hover:text-amber transition-colors">{item.title}</h4>
                <p className="text-sm text-gray-500 mb-4">{item.desc}</p>
                <div className="flex items-center text-xs font-bold text-navy/60 uppercase tracking-wider">
                  Request Now <ArrowRight className="w-3 h-3 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA Banner */}
      <section id="contact" className="py-16 bg-amber">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-navy mb-2">Have Questions? We're Here to Help.</h2>
              <p className="text-navy/70 font-bold">Monday–Friday, 9AM–5PM ET</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-navy text-white font-bold py-4 px-8 rounded-xl hover:bg-navy/90 transition-all flex items-center justify-center space-x-2">
                <MessageSquare className="w-5 h-5" />
                <span>Chat with an Agent</span>
              </button>
              <button className="bg-white text-navy font-bold py-4 px-8 rounded-xl hover:bg-gray-100 transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const handleStartRegistration = () => {
    if (selectedCategory === "ucr") {
      setView("ucr-register");
    } else if (selectedCategory === "mcs-150") {
      setView("mcs-150-register");
    } else if (selectedCategory === "boc-3") {
      setView("boc-3-register");
    } else if (selectedCategory === "ca-number") {
      setView("ca-number-register");
    } else if (selectedCategory === "clearinghouse") {
      setView("clearinghouse-register");
    } else if (selectedCategory === "safety-audit") {
      setView("safety-audit");
    } else if (selectedCategory === "dot-number" && view === "operating-authority") {
      setView("register");
    } else {
      setView("register");
    }
    window.scrollTo(0, 0);
  };

  const handleMCS150Start = (dotNumber: string) => {
    setPrefilledDot(dotNumber);
    setView("register");
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-navy selection:bg-amber/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || view !== "home" ? "bg-white shadow-md py-2" : "bg-navy/90 backdrop-blur-sm py-4"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button onClick={() => setView("home")} className="flex items-center space-x-2">
                <span className={`text-2xl font-bold ${scrolled || view !== "home" ? "text-navy" : "text-white"}`}>
                  Free <span className="text-amber">Trucking</span> Authority
                </span>
              </button>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-6">
                {["Home", "Get Started", "Compliance", "Request", "Contact"].map((item) => (
                  <a 
                    key={item} 
                    href={view === "home" ? `#${item.toLowerCase().replace(" ", "-")}` : "#"}
                    onClick={(e) => {
                      if (view !== "home") {
                        e.preventDefault();
                        setView("home");
                      }
                    }}
                    className={`text-sm font-medium hover:text-amber transition-colors ${scrolled || view !== "home" ? "text-navy" : "text-white"}`}
                  >
                    {item}
                  </a>
                ))}
              </div>
              <div className="flex items-center space-x-4 border-l border-gray-300 pl-6">
                <div className={`flex items-center space-x-2 ${scrolled || view !== "home" ? "text-navy" : "text-white"}`}>
                  <Phone className="w-4 h-4 text-amber" />
                  <span className="text-sm font-bold">800-555-0199</span>
                </div>
                <button className="bg-amber hover:bg-amber/90 text-navy font-bold py-2 px-4 rounded-lg flex items-center space-x-2 transition-transform active:scale-95">
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat with an Agent</span>
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`${scrolled || view !== "home" ? "text-navy" : "text-white"} p-2`}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                {["Home", "Get Started", "Compliance", "Request", "Contact"].map((item) => (
                  <a
                    key={item}
                    href={view === "home" ? `#${item.toLowerCase().replace(" ", "-")}` : "#"}
                    className="block px-3 py-2 text-base font-medium text-navy hover:bg-gray-50 hover:text-amber"
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (view !== "home") setView("home");
                    }}
                  >
                    {item}
                  </a>
                ))}
                <div className="px-3 py-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2 text-navy mb-4">
                    <Phone className="w-4 h-4 text-amber" />
                    <span className="font-bold">800-555-0199</span>
                  </div>
                  <button className="w-full bg-amber text-navy font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat with an Agent</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className={view !== "home" ? "pt-24" : ""}>
        <AnimatePresence mode="wait">
          {view === "home" ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {renderHome()}
            </motion.div>
          ) : view === "category-info" ? (
            <motion.div
              key="category-info"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <CategoryInfo 
                category={selectedCategory}
                onBack={() => setView("home")} 
                onStart={handleStartRegistration} 
              />
            </motion.div>
          ) : view === "ucr-register" ? (
            <motion.div
              key="ucr-register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <UCRRegistrationForm onBack={() => setView("category-info")} />
            </motion.div>
          ) : view === "mcs-150-register" ? (
            <motion.div
              key="mcs-150-register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <MCS150Form 
                onBack={() => setView("category-info")} 
                onStartRegistration={handleMCS150Start}
                onNoDot={() => {
                  setPrefilledDot("");
                  setView("register");
                }}
              />
            </motion.div>
          ) : view === "boc-3-register" ? (
            <motion.div
              key="boc-3-register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <BOC3Form 
                onBack={() => setView("category-info")} 
                prefilledDot={prefilledDot}
                onComplete={(data) => {
                  console.log("BOC-3 Data:", data);
                  alert("BOC-3 Application Submitted!");
                  setView("home");
                }} 
              />
            </motion.div>
          ) : view === "operating-authority" ? (
            <motion.div
              key="operating-authority"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <OperatingAuthority 
                onBack={() => setView("home")}
                onStart={(dot) => {
                  setPrefilledDot(dot);
                  setSelectedCategory("dot-number");
                  setView("operating-authority-form");
                }}
                onNoDot={() => {
                  setPrefilledDot("");
                  setSelectedCategory("dot-number");
                  setView("register");
                }}
                initialDot={prefilledDot}
              />
            </motion.div>
          ) : view === "operating-authority-form" ? (
            <motion.div
              key="operating-authority-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <OperatingAuthorityForm 
                onBack={() => setView("operating-authority")}
                prefilledDot={prefilledDot}
                onComplete={(data) => {
                  console.log("Operating Authority Data:", data);
                  alert("Operating Authority Application Submitted!");
                  setView("home");
                }}
              />
            </motion.div>
          ) : view === "ca-number-register" ? (
            <motion.div
              key="ca-number-register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <CANumberRegistration 
                onBack={() => setView("category-info")}
                onNext={(data) => {
                  console.log("CA Number Registration Data:", data);
                  alert("CA Number Registration Submitted!");
                  setView("home");
                }}
              />
            </motion.div>
          ) : view === "clearinghouse-register" ? (
            <motion.div
              key="clearinghouse-register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ClearinghouseRegistration 
                onBack={() => setView("category-info")}
                onNext={(service) => {
                  console.log("Clearinghouse Service Selected:", service);
                  alert(`Clearinghouse ${service} request submitted!`);
                  setView("home");
                }}
              />
            </motion.div>
          ) : view === "safety-audit" ? (
            <motion.div
              key="safety-audit"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <SafetyAudit 
                onBack={() => setView("category-info")}
                onStart={(dot) => {
                  setPrefilledDot(dot);
                  setView("register");
                }}
              />
            </motion.div>
          ) : view === "privacy" ? (
            <motion.div
              key="privacy"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <PrivacyPolicy onBack={() => setView("home")} />
            </motion.div>
          ) : view === "terms" ? (
            <motion.div
              key="terms"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <TermsAndConditions onBack={() => setView("home")} />
            </motion.div>
          ) : (
            <motion.div
              key="register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <RegistrationForm 
                onBack={() => setView(selectedCategory === "mcs-150" ? "mcs-150-register" : "category-info")} 
                prefilledDot={prefilledDot}
                isMcs150={selectedCategory === "mcs-150"}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            <div className="lg:col-span-2">
              <button onClick={() => setView("home")} className="inline-block mb-6">
                <span className="text-2xl font-bold">
                  Free <span className="text-amber">Trucking</span> Authority
                </span>
              </button>
              <p className="text-gray-400 mb-8 max-w-sm">
                Your trusted partner for DOT and FMCSA compliance. We simplify the regulatory process so you can keep your wheels turning.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-amber uppercase text-xs tracking-widest">Get Started</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><button onClick={() => handleCategoryClick("dot-number")} className="hover:text-white transition-colors">DOT Number</button></li>
                <li><button onClick={() => handleCategoryClick("dot-number")} className="hover:text-white transition-colors">Operating Authority</button></li>
                <li><button onClick={() => handleCategoryClick("ca-number")} className="hover:text-white transition-colors">CA Number</button></li>
                <li><button onClick={() => handleCategoryClick("dot-number")} className="hover:text-white transition-colors">TxDOT Number</button></li>
                <li><button onClick={() => handleCategoryClick("clearinghouse")} className="hover:text-white transition-colors">Clearinghouse</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-amber uppercase text-xs tracking-widest">Compliance</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><button onClick={() => handleCategoryClick("mcs-150")} className="hover:text-white transition-colors">MCS-150</button></li>
                <li><button onClick={() => handleCategoryClick("ucr")} className="hover:text-white transition-colors">UCR Registration</button></li>
                <li><button onClick={() => handleCategoryClick("boc-3")} className="hover:text-white transition-colors">BOC-3 Form</button></li>
                <li><button onClick={() => handleCategoryClick("dot-number")} className="hover:text-white transition-colors">MCSA-5889</button></li>
                <li><button onClick={() => handleCategoryClick("safety-audit")} className="hover:text-white transition-colors">Safety Audit</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-amber uppercase text-xs tracking-widest">Help & Support</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#contact" onClick={() => setView("home")} className="hover:text-white transition-colors">Contact Us</a></li>
                <li><button className="hover:text-white transition-colors">Chat with Agent</button></li>
                <li><button onClick={() => { setView("terms"); window.scrollTo(0, 0); }} className="hover:text-white transition-colors">Terms & Conditions</button></li>
                <li><button onClick={() => { setView("privacy"); window.scrollTo(0, 0); }} className="hover:text-white transition-colors">Privacy Policy</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 text-center">
            <p className="text-gray-500 text-xs mb-4">
              © {new Date().getFullYear()} Free Trucking Authority. All Rights Reserved.
            </p>
            <p className="text-gray-600 text-[10px] max-w-4xl mx-auto leading-relaxed italic">
              Disclaimer: Free Trucking Authority is a private third-party provider offering services for a fee. 
              We are not affiliated with any government authority such as USDOT or FMCSA. 
              Our services are designed to assist carriers with regulatory compliance and filing requirements.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
