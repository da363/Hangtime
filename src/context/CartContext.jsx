import { createContext, useContext, useEffect, useState } from "react";
import { products } from "../data/products";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("hangtime.cart")) || []; } catch { return []; }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try { localStorage.setItem("hangtime.cart", JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const same = (a, b) => a.id === b.id && a.size === b.size;

  const add = (id, size, qty) => {
    setCart((c) => {
      const i = c.findIndex((l) => same(l, { id, size }));
      if (i < 0) return [...c, { id, size, qty }];
      const next = [...c];
      next[i] = { ...next[i], qty: next[i].qty + qty };
      return next;
    });
    setToast({ msg: `${products[id].name} added to cart`, key: Date.now() });
  };
  const setQty = (line, qty) =>
    setCart((c) => (qty < 1 ? c.filter((l) => !same(l, line)) : c.map((l) => (same(l, line) ? { ...l, qty } : l))));
  const remove = (line) => setQty(line, 0);
  const clear = () => setCart([]);
  const count = cart.reduce((s, l) => s + l.qty, 0);

  return (
    <CartContext.Provider value={{ cart, add, setQty, remove, clear, count, toast }}>
      {children}
    </CartContext.Provider>
  );
}
