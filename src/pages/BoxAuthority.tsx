import { Check } from "lucide-react";
import SmartLink from "../components/SmartLink";
import { useCart } from "../shop/Cart";
import { findShopItem, formatPrice } from "../shop/catalog";
import { navigateTo } from "../router";
import { imgSet } from "../lib/images";

export const BOX_SERVICES = ["Authority application", "LLC formation", "EIN application", "BOC-3", "SCAC code", "Form 2290", "IRP", "DOT binder", "IFTA", "Drug & Alcohol Consortium", "MCS-150"];

const BOX_COMPLETE_ITEM = findShopItem("box-complete");

export default function BoxAuthority() {
  const { add } = useCart();
  return <div className="authority-page">
    <nav className="authority-tabs" aria-label="Authority types">
      <SmartLink to="/semi-authority">Semi Authority</SmartLink><SmartLink to="/hot-shot-authority">Hot Shot Authority</SmartLink><SmartLink to="/box-authority" aria-current="page">Box Truck Authority</SmartLink>
    </nav>
    <section className="authority-hero">
      <img {...imgSet("/images/box-van-hero.jpg")} alt="" width={1584} height={672} fetchPriority="high" decoding="async" /><div className="authority-hero-shade" />
      <div className="authority-hero-content"><p className="authority-eyebrow">Box Truck • Sprinter Van • Miscellaneous Equipment</p><h1>One package.<br />Your setup handled.</h1><p className="authority-hero-description">Professional help with your business formation, authority application, and applicable setup paperwork.</p></div>
    </section>
    <section className="box-package-wrap"><div className="box-package">
      <h2>Complete Setup Package</h2><p className="box-price">{BOX_COMPLETE_ITEM ? formatPrice(BOX_COMPLETE_ITEM.price) : ""}</p><p className="box-price-label">QP processing fees</p>
      <h3>One package covering all 11 services below.</h3>
      <ul>{BOX_SERVICES.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
      <button type="button" onClick={() => { add("box-complete"); navigateTo("/cart"); }}>Choose Complete Setup</button>
      <p className="box-note">Services are processed as applicable to your equipment and operation.<br />Government fees are additional. IFTA processing: $50 for each additional truck, when applicable.<br />Tax and refund terms are under review; please confirm details with our team.</p>
    </div></section>
    <section className="authority-consultation"><h2>Questions before you start?</h2><SmartLink to="/contact">Free Consultation</SmartLink></section>
    <p className="box-terms">This package is not eligible for Circle Network or other rebates.<br />Application submission is not authorization to haul.</p>
  </div>;
}
