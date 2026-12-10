import { Check } from "lucide-react";
import { type View } from "../brand";
import SmartLink from "../components/SmartLink";
import AddToCart from "../shop/AddToCart";
import { useCart } from "../shop/Cart";
import { navigateTo } from "../router";
import { AUTHORITY_PACKAGES } from "../shop/catalog";
import { imgSet } from "../lib/images";

type AuthorityKind = "semi-authority" | "hot-shot-authority";

const packages = [
  {
    title: "Authority Only",
    question: "Already have your LLC and EIN?",
    features: ["Professional authority application"],
    button: "Choose Authority Only",
  },
  {
    title: "EIN + Authority",
    question: "Have your LLC, but need an EIN?",
    features: ["EIN application assistance", "Professional authority application"],
    button: "Choose EIN + Authority",
  },
  {
    title: "LLC + EIN + Authority",
    question: "Starting your business from scratch?",
    features: ["LLC formation assistance", "EIN application assistance", "Professional authority application"],
    button: "Choose Complete Setup",
  },
];

export default function AuthorityPage({ kind }: { kind: AuthorityKind; onNavigate: (view: View) => void }) {
  const { add } = useCart();
  const hotShot = kind === "hot-shot-authority";
  const label = hotShot ? "Hot Shot Authority" : "Semi Authority";
  const products = AUTHORITY_PACKAGES.slice(hotShot ? 3 : 0, hotShot ? 6 : 3);
  const prices = products.map((product) => product.price);

  const choosePackage = (id: string) => {
    add(id);
    navigateTo("/cart");
  };

  return (
    <div className="authority-page">
      <nav className="authority-tabs" aria-label="Authority types">
        <SmartLink to="/semi-authority" aria-current={!hotShot ? "page" : undefined}>Semi Authority</SmartLink>
        <SmartLink to="/hot-shot-authority" aria-current={hotShot ? "page" : undefined}>Hot Shot Authority</SmartLink>
        <SmartLink to="/box-authority">Box Truck Authority</SmartLink>
      </nav>
      <section className="authority-hero">
        <img {...imgSet(hotShot ? "/images/hotshot-hero.jpg" : "/images/home-blue-semi.jpg")} alt="" width={1376} height={768} fetchPriority="high" decoding="async" />
        <div className="authority-hero-shade" />
        <div className="authority-hero-content">
          <p className="authority-eyebrow">{label}</p>
          <h1>Get Your Authority<br />Setup Fees Back</h1>
          <p className="authority-hero-description">Professional setup today. A full<br className="authority-desktop-break" /> Circle Network rebate when you qualify.</p>
        </div>
      </section>

      <section className="authority-content" aria-labelledby="rebate-heading">
        <h2 id="rebate-heading" className="authority-section-label">Full Circle Network Rebate</h2>
        <div className="authority-steps">
          <div className="authority-step"><span>1.</span><strong>Sign your<br /> factoring contract</strong></div>
          <div className="authority-and"><span>AND</span></div>
          <div className="authority-step"><span>2.</span><strong>Bind insurance with a<br /> preferred insurance vendor</strong></div>
        </div>
        <p className="authority-explainer">Pay your QP setup fee upfront. Receive a full rebate once both requirements are met.</p>
        <div className="authority-free"><strong>FREE</strong> processing for remaining covered<br className="authority-desktop-break" /> FMCSA/Authority setup services</div>
        <p className="authority-disclaimer">Government fees and third-party costs are separate and are not included in the rebate.</p>

        <h2 className="authority-title">Choose your starting point.</h2>
        <div className="authority-packages">
          {packages.map((item, index) => (
            <article className="authority-package" key={item.title}>
              <h3>{item.title}</h3>
              <div className="authority-price"><strong>${prices[index]}</strong><span>QP service fee</span></div>
              <h4>{item.question}</h4>
              <ul>{item.features.map(feature => <li key={feature}><Check aria-hidden="true" /><span>{feature}</span></li>)}</ul>
              <p className="authority-rebate">Full ${prices[index]} Rebate<br /> when qualified</p>
              <button type="button" onClick={() => choosePackage(products[index].id)}>{item.button}</button>
              <AddToCart id={products[index].id} className="authority-add-cart" />
            </article>
          ))}
        </div>

        <div className="authority-insurance">
          <h2>Review Insurance Before Moving Forward</h2>
          <p>After submitting your authority application, we review insurance options with you before proceeding with the remaining setup, so you can decide whether the cost fits your budget.</p>
        </div>
      </section>
      <section className="authority-consultation">
        <h2>Questions before you start?</h2>
        <SmartLink to="/contact">Free Consultation</SmartLink>
      </section>
      <p className="authority-bottom-note">Application submission is not authorization to haul.</p>

    </div>
  );
}
