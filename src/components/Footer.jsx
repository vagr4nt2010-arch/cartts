import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div><img src="/logos/cartts-white.png" alt="CARTTS" width="120" /><p>MORE THAN JUST STYLE.</p></div>
        <div><h4>Shop</h4><Link to="/shop?filter=new">New Arrivals</Link><Link to="/shop?category=Men">Men</Link><Link to="/shop?category=Women">Women</Link><Link to="/shop">Shop All</Link></div>
        <div><h4>Company</h4><Link to="/about">Our Story</Link><Link to="/cart">Your Bag</Link></div>
        <div><h4>Contact</h4><a href="mailto:hello@cartts.example">hello@cartts.example</a><span>Philippines</span></div>
      </div>
      <div className="container copy">© {new Date().getFullYear()} CARTTS. All rights reserved.</div>
    </footer>
  );
}
