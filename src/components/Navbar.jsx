import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
const links = [["Home", "/"], ["New Arrivals", "/shop?filter=new"], ["Men", "/shop?category=Men"], ["Women", "/shop?category=Women"], ["Shop All", "/shop"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const { count } = useCart();
  const nav = useNavigate();
  const go = (e) => { e.preventDefault(); nav(`/shop?q=${encodeURIComponent(q.trim())}`); setSearching(false); setOpen(false); };
  return (
    <header className="nav">
      <div className="container nav-in">
        <button className="icon burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <Link to="/" className="logo" aria-label="CARTTS home"><img src="/logos/cartts-white.png" alt="CARTTS" /></Link>
        <nav className={"links" + (open ? " open" : "")}>
          {links.map(([t, to]) => <Link key={t} to={to} onClick={() => setOpen(false)}>{t}</Link>)}
        </nav>
        <div className="actions">
          <button className="icon" aria-label="Search" onClick={() => setSearching(!searching)}>⌕</button>
          <Link className="icon" to="/cart" aria-label={`Bag, ${count} items`}>👜<span className="badge">{count}</span></Link>
        </div>
      </div>
      {searching && (
        <form className="container searchbar" onSubmit={go}>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" aria-label="Search products" />
          <button className="btn light" type="submit">Search</button>
        </form>
      )}
    </header>
  );
}
