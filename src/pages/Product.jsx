import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { products, peso } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
export default function Product() {
  const { id } = useParams(); const nav = useNavigate(); const { add } = useCart();
  const item = products.find((x) => x.id === id);
  const [size, setSize] = useState(""); const [color, setColor] = useState(item?.colors[0] || ""); const [err, setErr] = useState("");
  if (!item) return (<main className="container page"><h1>Product not found</h1><Link className="btn" to="/shop">Back to shop</Link></main>);
  const out = item.stock === 0;
  const addIt = () => { if (!size) return setErr("Please select a size."); add(item.id, size, color); nav("/cart"); };
  return (<main className="container page pdp">
    <div><img className="pdp-img" src={item.images[0]} alt={item.name} /></div>
    <div>
      <p className="muted">{item.category}</p><h1 className="pdp-h">{item.name}</h1>
      <p className="price big">{item.salePrice ? <><b>{peso(item.salePrice)}</b> <s>{peso(item.price)}</s></> : <b>{peso(item.price)}</b>}</p>
      <p>{item.description}</p>
      <h4>Size</h4><div className="opts">{item.sizes.map((s) => <button key={s} className={"opt" + (size === s ? " on" : "")} onClick={() => { setSize(s); setErr(""); }}>{s}</button>)}</div>
      <h4>Color</h4><div className="opts">{item.colors.map((c) => <button key={c} className={"opt" + (color === c ? " on" : "")} onClick={() => setColor(c)}>{c}</button>)}</div>
      <p className="muted">{out ? "Out of stock" : item.stock <= 5 ? `Only ${item.stock} left` : "In stock"}</p>
      {err && <p role="alert" className="error">{err}</p>}
      <button className="btn full" disabled={out} onClick={addIt}>{out ? "SOLD OUT" : "ADD TO BAG"}</button>
    </div></main>);
}
