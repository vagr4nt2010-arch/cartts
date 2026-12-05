import { Link } from "react-router-dom";
import { peso } from "../data/products.js";
export default function ProductCard({ item }) {
  return (
    <Link to={`/product/${item.id}`} className="card">
      <div className="thumb">
        <img src={item.images[0]} alt={item.name} loading="lazy" />
        {item.isNew && <span className="tag">New</span>}
        {!item.isNew && item.isBest && <span className="tag">Best Seller</span>}
        {item.stock === 0 && <span className="tag out">Sold out</span>}
      </div>
      <h3>{item.name}</h3>
      <p className="muted">{item.category}</p>
      <p className="price">{item.salePrice ? <><b>{peso(item.salePrice)}</b> <s>{peso(item.price)}</s></> : <b>{peso(item.price)}</b>}</p>
    </Link>
  );
}
