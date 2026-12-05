import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";

function Soon({ title }) {
  return (<main className="container page"><h1>{title}</h1><p className="muted">Coming soon.</p><Link className="btn" to="/">Back to home</Link></main>);
}
function NotFound() {
  return (<main className="container page"><h1>Page not found</h1><p className="muted">That page does not exist.</p><Link className="btn" to="/shop">Shop all</Link></main>);
}
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (<>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Soon title="Checkout" />} />
      <Route path="/about" element={<Soon title="Our Story" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </>);
}
