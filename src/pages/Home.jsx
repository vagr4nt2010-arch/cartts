import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";
import { images } from "../config/images.js";
const Title = ({ children, to }) => (<div className="sec-title"><h2>{children}</h2>{to && <Link to={to}>Shop all</Link>}</div>);
export default function Home() {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  const submit = (e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg("Please enter a valid email."); setMsg("Thanks for subscribing!"); setEmail(""); };
  return (<main>
    <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url(${images.hero})` }}>
      <div className="container hero-in">
        <h1>WEAR YOUR IDENTITY.</h1>
        <p>Premium streetwear and everyday essentials, made to move with you.</p>
        <Link className="btn light" to="/shop">SHOP NOW</Link>
      </div>
    </section>
    <section className="container sec"><Title to="/shop?filter=new">New Arrivals</Title>
      <div className="grid">{products.filter((x) => x.isNew).slice(0, 4).map((x) => <ProductCard key={x.id} item={x} />)}</div></section>
    <section className="container sec"><Title>Featured Collections</Title>
      <div className="grid3">{images.collections.map((c) => (
        <Link key={c.title} to={c.to} className="tile" style={{ backgroundImage: `linear-gradient(transparent,rgba(0,0,0,.6)),url(${c.src})` }}><span>{c.title}</span></Link>))}</div></section>
    <section className="container sec"><Title to="/shop?filter=best">Best Sellers</Title>
      <div className="grid">{products.filter((x) => x.isBest).slice(0, 4).map((x) => <ProductCard key={x.id} item={x} />)}</div></section>
    <section className="container sec"><div className="grid2">{images.promo.map((b) => (
      <Link key={b.title} to={b.to} className="banner" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${b.src})` }}>
        <h3>{b.title}</h3><p>{b.text}</p></Link>))}</div></section>
    <section className="story"><div className="container story-in">
      <img src={images.story} alt="CARTTS store" loading="lazy" />
      <div><h2>MORE THAN JUST STYLE.</h2><p>CARTTS is a Philippine fashion and reselling brand built on confidence, clean design, and pieces you actually wear. We pick every item with care so your look stays yours.</p><Link className="btn" to="/about">Our story</Link></div></div></section>
    <section className="news"><div className="container"><h2>Join the list</h2><p>New drops and offers, straight to your inbox.</p>
      <form onSubmit={submit} className="news-form" noValidate>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" />
        <button className="btn light" type="submit">Subscribe</button></form>
      <p role="status" className="news-msg">{msg}</p></div></section>
  </main>);
}
