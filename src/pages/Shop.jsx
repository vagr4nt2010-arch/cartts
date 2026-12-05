import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { products, priceOf } from "../data/products.js";
export default function Shop() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") || "", category = sp.get("category") || "", filter = sp.get("filter") || "";
  const max = Number(sp.get("max")) || 0, sort = sp.get("sort") || "newest";
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }); };
  let list = products.filter((x) =>
    (!q || x.name.toLowerCase().includes(q.toLowerCase())) && (!category || x.category === category) &&
    (!max || priceOf(x) <= max) && (filter !== "new" || x.isNew) && (filter !== "best" || x.isBest) && (filter !== "sale" || x.salePrice));
  list = [...list].sort((a, b) => sort === "low" ? priceOf(a) - priceOf(b) : sort === "high" ? priceOf(b) - priceOf(a) : Number(b.isNew) - Number(a.isNew));
  return (<main className="container page">
    <h1>{category || (filter === "new" ? "New Arrivals" : filter === "best" ? "Best Sellers" : filter === "sale" ? "Sale" : "Shop All")}</h1>
    <div className="filters">
      <input value={q} onChange={(e) => set("q", e.target.value)} placeholder="Search by name" aria-label="Search by name" />
      <select value={category} onChange={(e) => set("category", e.target.value)} aria-label="Category"><option value="">All categories</option><option>Men</option><option>Women</option></select>
      <select value={max} onChange={(e) => set("max", e.target.value === "0" ? "" : e.target.value)} aria-label="Max price"><option value="0">Any price</option><option value="1000">Under ₱1,000</option><option value="2000">Under ₱2,000</option><option value="3000">Under ₱3,000</option></select>
      <select value={sort} onChange={(e) => set("sort", e.target.value)} aria-label="Sort"><option value="newest">Newest</option><option value="low">Lowest price</option><option value="high">Highest price</option></select>
    </div>
    {list.length ? <div className="grid">{list.map((x) => <ProductCard key={x.id} item={x} />)}</div>
      : <p className="muted">No products match your filters.</p>}
  </main>);
}
