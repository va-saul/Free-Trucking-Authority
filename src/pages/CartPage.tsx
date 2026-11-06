import { ShoppingCart, Trash2 } from "lucide-react";
import SmartLink from "../components/SmartLink";
import { useCart } from "../shop/Cart";
import { findShopItem, formatPrice, type ShopItem } from "../shop/catalog";

export default function CartPage() {
  const { ids, remove, clear } = useCart();
  const items = ids.map(findShopItem).filter((item): item is ShopItem => !!item);
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const hasPackage = items.some((item) => item.type === "package");
  const hasService = items.some((item) => item.type === "service");
  const hasMultiplePackages = items.filter((item) => item.type === "package").length > 1;
  return (
    <div className="cart-page">
      <div className="cart-heading"><div><p className="cart-eyebrow">Your selections</p><h1>Your cart</h1><p>Review your QP service selections before getting started.</p></div><ShoppingCart aria-hidden="true" /></div>
      {items.length === 0 ? (
        <div className="cart-empty"><h2>Your cart is empty</h2><p>Explore authority packages and services to get started.</p><SmartLink to="/free-authority-setup">Browse services</SmartLink><SmartLink to="/semi-authority">View semi packages</SmartLink></div>
      ) : (
        <div className="cart-layout">
          <div>
            <div className="cart-items">
              {items.map((item) => <div className="cart-item" key={item.id}><div><h2>{item.name}</h2><p>{item.description}</p><button type="button" onClick={() => remove(item.id)}><Trash2 aria-hidden="true" size={15} /> Remove</button></div><strong>{formatPrice(item.price)}</strong></div>)}
            </div>
            <button type="button" className="cart-clear" onClick={clear}>Clear cart</button>
            {hasMultiplePackages && <p className="cart-warning">You have selected multiple authority packages. Please review whether you need each one with our team.</p>}
            {hasPackage && hasService && <p className="cart-warning">Packages may already include some individual services. Please review your selections with our team to avoid paying twice.</p>}
            <p className="cart-note">Individual services are shown at standard pricing. Factoring, insurance, and Circle Network eligibility are not applied automatically. Government fees and third-party costs are separate. Tax, refund and cancellation terms should be confirmed with our team.</p>
          </div>
          <aside className="cart-summary"><h2>Order summary</h2><div><span>Estimated service subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Final pricing and eligibility must be confirmed with our team.</p><SmartLink to="/checkout" className="cart-review-checkout">Review checkout</SmartLink><p role="status">Online payments are not available yet. No payment will be collected here.</p><SmartLink to="/contact">Request a free consultation</SmartLink></aside>
        </div>
      )}
    </div>
  );
}
