import { Link } from "react-router-dom";
import { useCart, FREE_SHIP } from "../context/CartContext.jsx";
import { peso, priceOf } from "../data/products.js";
export default function Cart() {
  const { lines, subtotal, shipping, total, setQty, remove } = useCart();
  if (!lines.length) return (<main className="container page"><h1>Your bag is empty</h1><p className="muted">Add something you love.</p><Link className="btn" to="/shop">Shop all</Link></main>);
  return (<main className="container page"><h1>Your Bag</h1>
    <div className="cart">
      <div>{lines.map((l, i) => (
        <div className="line" key={`${l.id}-${l.size}-${l.color}`}>
          <img src={l.product.images[0]} alt={l.product.name} />
          <div><Link to={`/product/${l.id}`}><b>{l.product.name}</b></Link><p className="muted">{l.size} · {l.color}</p><p>{peso(priceOf(l.product))}</p>
            <div className="qty"><button aria-label="Decrease" onClick={() => setQty(i, l.qty - 1)}>−</button><span>{l.qty}</span><button aria-label="Increase" onClick={() => setQty(i, l.qty + 1)}>+</button>
              <button className="link" onClick={() => remove(i)}>Remove</button></div></div>
          <b>{peso(priceOf(l.product) * l.qty)}</b></div>))}</div>
      <aside className="summary"><h3>Summary</h3>
        <p className="row"><span>Subtotal</span><span>{peso(subtotal)}</span></p>
        <p className="row"><span>Shipping</span><span>{shipping ? peso(shipping) : "Free"}</span></p>
        <p className="muted small">Free shipping over {peso(FREE_SHIP)}.</p>
        <p className="row total"><span>Total</span><span>{peso(total)}</span></p>
        <Link className="btn full" to="/checkout">CHECKOUT</Link></aside>
    </div></main>);
}
