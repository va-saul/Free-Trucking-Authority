import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { findShopItem } from "./catalog";

const STORAGE_KEY = "qp-service-cart-v1";

type CartState = {
  ids: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(stored)) {
        setIds([...new Set(stored.filter((id): id is string => typeof id === "string" && !!findShopItem(id)))]);
      }
    } catch { /* Storage may be unavailable; the cart still works for this session. */ }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ids)); } catch { /* Continue in memory. */ }
  }, [ids, loaded]);

  const add = (id: string) => {
    if (findShopItem(id)) setIds((current) => current.includes(id) ? current : [...current, id]);
  };
  const remove = (id: string) => setIds((current) => current.filter((item) => item !== id));
  const clear = () => setIds([]);
  return <CartContext.Provider value={{ ids, add, remove, clear }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used within CartProvider");
  return cart;
}
