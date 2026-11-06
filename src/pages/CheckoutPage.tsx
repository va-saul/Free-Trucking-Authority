import { ArrowLeft, Info } from "lucide-react";
import SmartLink from "../components/SmartLink";
import { useCart } from "../shop/Cart";
import { findShopItem, formatPrice, type ShopItem } from "../shop/catalog";
import { BOX_SERVICES } from "./BoxAuthority";

export default function CheckoutPage() {
  const { ids } = useCart();
  const items = ids.map(findShopItem).filter((item): item is ShopItem => !!item);
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  return <div className="checkout-page">
    <SmartLink to="/cart" className="checkout-back"><ArrowLeft size={18} /> Change package</SmartLink>
    <h1>Complete your order</h1>
    <div className="checkout-alert" role="status"><Info size={21} /><div><strong>Checkout preview only</strong><p>Online payments are not connected and the agreement terms are under review. No information or payment can be submitted here.</p></div></div>
    {items.length === 0 ? <div className="checkout-empty"><h2>Your cart is empty.</h2><SmartLink to="/semi-authority">Browse authority packages</SmartLink></div> : <div className="checkout-layout">
      <div className="checkout-left">
        <section className="checkout-card"><h2>Your information</h2><div className="checkout-card-body"><p>Contact and business details for your order.</p><fieldset disabled className="checkout-fields" aria-label="Customer information preview">
          <label>First name <input /></label><label>Last name <input /></label><label>Email <input type="email" /></label><label>Phone <input type="tel" /></label><label className="checkout-span">Business name (if formed)<input /></label><label>State of formation<select><option>Select a state</option></select></label><label>Role / title<input /></label>
        </fieldset></div></section>
        <section className="checkout-card"><h2>Payment details</h2><div className="checkout-card-body"><p>Payment collection will be available once the secure integration is ready. Please do not enter card details.</p><fieldset disabled className="checkout-fields" aria-label="Payment details unavailable"><label className="checkout-span">Card number<input placeholder="Unavailable" /></label><label>Expiration<input placeholder="MM / YY" /></label><label>CVC<input placeholder="Unavailable" /></label><label>Billing ZIP<input placeholder="Unavailable" /></label></fieldset></div></section>
        <section className="checkout-card"><h2>Acknowledgments and agreement</h2><div className="checkout-card-body"><p>Tax, refund, cancellation and agreement terms are being reviewed before checkout can be enabled.</p><p><a href="/documents/ancillary-services-agreement-reference.pdf" target="_blank" rel="noopener noreferrer">Review the supplied agreement (PDF)</a> <span aria-hidden="true"> | </span> <SmartLink to="/privacy-policy">Privacy Notice</SmartLink></p></div></section>
        <button className="checkout-disabled" type="button" disabled>Payment unavailable</button>
      </div>
      <aside className="checkout-card checkout-summary"><h2>Order summary</h2><div className="checkout-card-body">
        {items.map(item => <div className="checkout-summary-item" key={item.id}><h3>{item.name}</h3><p>{item.description}</p>{item.id === "box-complete" && <ul>{BOX_SERVICES.map(s => <li key={s}>{s}</li>)}</ul>}<strong>{formatPrice(item.price)}</strong>{item.type === "package" && item.id !== "box-complete" && <p className="checkout-rebate">Full {formatPrice(item.price)} Circle Network rebate when qualified. Requires a factoring contract and insurance with a preferred vendor; the rebate is not deducted today.</p>}{item.id === "box-complete" && <p className="checkout-rebate">No rebates. Services are processed as applicable to your equipment and operation. IFTA processing: $50 per additional truck when applicable.</p>}</div>)}
        <div className="checkout-total"><span>Estimated service subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Government fees are separate. Tax, refund and cancellation terms require review. Consult our team before placing an order.</p><SmartLink to="/contact">Questions? Request a consultation</SmartLink>
      </div></aside>
    </div>}
  </div>;
}
