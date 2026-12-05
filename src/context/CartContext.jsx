import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products, priceOf } from "../data/products.js";
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
const KEY = "cartts_cart";
export const FREE_SHIP = 3000, SHIP_FEE = 150;
const stockOf = (id) => products.find((x) => x.id === id)?.stock ?? 0;
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items]);
  const add = (id, size, color, qty = 1) => setItems((cur) => {
    const max = stockOf(id);
    const i = cur.findIndex((x) => x.id === id && x.size === size && x.color === color);
    if (i >= 0) return cur.map((x, j) => (j === i ? { ...x, qty: Math.min(max, x.qty + qty) } : x));
    return [...cur, { id, size, color, qty: Math.min(max, qty) }];
  });
  const setQty = (i, qty) => setItems((cur) => cur.map((x, j) => (j === i ? { ...x, qty: Math.max(1, Math.min(stockOf(x.id), qty)) } : x)));
  const remove = (i) => setItems((cur) => cur.filter((_, j) => j !== i));
  const value = useMemo(() => {
    const lines = items.map((x) => ({ ...x, product: products.find((p) => p.id === x.id) })).filter((x) => x.product);
    const count = lines.reduce((s, x) => s + x.qty, 0);
    const subtotal = lines.reduce((s, x) => s + priceOf(x.product) * x.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : SHIP_FEE;
    return { lines, count, subtotal, shipping, total: subtotal + shipping, add, setQty, remove };
  }, [items]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
