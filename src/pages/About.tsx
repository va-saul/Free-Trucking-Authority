import { ClipboardCheck, LaptopMinimalCheck, Users, ShieldCheck, Banknote, Truck } from "lucide-react";
import SmartLink from "../components/SmartLink";
import { imgSet } from "../lib/images";

export default function About() {
  return <div className="about-page">
    <section className="authority-hero about-hero"><img {...imgSet("/images/home-blue-semi.jpg")} alt="" width={1376} height={768} fetchPriority="high" decoding="async" /><div className="authority-hero-shade" /><div className="authority-hero-content"><p className="authority-eyebrow">About QP Trucking Solutions</p><h1>Your Authority Deserves<br />Experienced Hands.</h1><p className="authority-hero-description">Over 1,500 trucking companies helped.<br />FMCSA and Motus specialists on your side.</p></div></section>
    <div className="about-stats"><div><strong>Since 2017</strong><span>Helping trucking businesses launch</span></div><div><strong>1,500+</strong><span>Trucking companies helped</span></div></div>
    <section className="about-process"><div className="about-inner"><h2>FMCSA &amp; Motus: We Know the Process.</h2><p>Your authority application is the foundation of your trucking business. The details matter—and you shouldn’t have to figure them out alone.</p><p>QP Trucking Solutions brings years of trucking startup experience to your application. We help you navigate FMCSA requirements and the Motus registration process, organize the information needed, and understand what comes next.</p><div className="about-feature-grid">{[
      { icon: ClipboardCheck, title: "Professional Preparation", text: "Help getting business information and application details in order before submission." },
      { icon: LaptopMinimalCheck, title: "Guidance Through the Process", text: "Support with registration steps, paperwork questions, and next steps." },
      { icon: Users, title: "A Team Beyond the Application", text: "Help connecting authority setup with insurance, factoring, and equipment finance." },
    ].map(item => <div key={item.title}><item.icon aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></div>)}</div><strong className="about-tagline">Put our experience to work—and spend less time figuring out the paperwork.</strong></div></section>
    <section className="about-services about-inner"><h2>One Call Does It All.</h2><p>Since 2017, we’ve helped more than 1,500 trucking companies get started and work toward their business goals. We bring the pieces together so you have one team to call as your business grows.</p><div className="about-service-grid">{[
      { icon: ClipboardCheck, title: "FMCSA Setup", text: "Authority application preparation and FMCSA/Motus guidance." },
      { icon: ShieldCheck, title: "Trucking Insurance", text: "Coverage options for your equipment, operation, and budget." },
      { icon: Banknote, title: "Factoring", text: "Working cash from eligible unpaid freight invoices." },
      { icon: Truck, title: "Equipment Finance", text: "Financing options for your next truck or equipment purchase." },
    ].map(item => <div key={item.title}><item.icon aria-hidden="true" /><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div></section>
    <section className="about-award"><h2>Top Trucking Factoring Solution 2026</h2><p><strong><em>Recognized by Transportation Review</em></strong></p><p>Awarded to QP Trucking Solutions by the publication’s editorial board.</p></section>
    <section className="about-cta"><h2>Start With Experience. Move Forward With Confidence.</h2><p>Tell us where you are in the process. We’ll help you understand your next step.</p><SmartLink to="/contact">Free Consultation</SmartLink></section>
  </div>;
}
