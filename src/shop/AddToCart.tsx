import { useCart } from "./Cart";

export default function AddToCart({ id, className = "" }: { id: string; className?: string }) {
  const { ids, add } = useCart();
  const added = ids.includes(id);
  return (
    <button type="button" onClick={() => add(id)} disabled={added} className={className}>
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
