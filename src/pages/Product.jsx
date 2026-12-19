import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { products, sizes, fmt } from "../data/products";

export default function Product() {
  const { id } = useParams();
  return <ProductView key={id} id={Number(id)} />;
}

function ProductView({ id }) {
  const product = products[id];
  const { add } = useCart();
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [tries, setTries] = useState(0);

  if (!product) {
    return (
      <div className="wrap empty">
        <h2>Shoe not found</h2>
        <Link to="/shop" className="btn">Back to shop</Link>
      </div>
    );
  }

  const addToCart = () => {
    if (!size) { setTries((t) => t + 1); return; }
    add(product.id, size, qty);
  };

  const zoomOrigin = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };

  const start = id % 5;
  const related = products.filter((p) => p.id !== id).slice(start, start + 3);

  return (
    <section>
      <div className="wrap">
        <Link to="/shop" style={{ color: "var(--mute)" }}>← Back to shop</Link>
        <div className="pd" style={{ marginTop: 16 }}>
          <div className="zoom">
            <img src={product.img} alt={product.name} onMouseMove={zoomOrigin} />
          </div>
          <div>
            <span className="tag" style={{ position: "static" }}>{product.cat}</span>
            <h1 style={{ fontSize: "clamp(2.6rem,7vw,4.4rem)", marginTop: 12 }}>{product.name}</h1>
            <div className="price">{fmt(product.price)}</div>
            <p style={{ color: "var(--mute)" }}>{product.desc}</p>

            <b>Size (EU)</b>
            <div className="sizes" key={tries} style={tries ? { animation: "shake .4s" } : undefined}>
              {sizes.map((s) => (
                <button key={s} className={"sz" + (size === s ? " on" : "")} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
            {tries > 0 && !size && <p style={{ color: "var(--acc)", margin: "-8px 0 14px" }}>Pick a size to continue.</p>}

            <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              <div className="qty">
                <button aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button aria-label="More" onClick={() => setQty(qty + 1)}>+</button>
              </div>
              <button className="btn" onClick={addToCart}>Add to cart</button>
            </div>

            <ul className="sp">
              <li>Cushioned midsole for impact</li>
              <li>Herringbone outsole for grip</li>
              <li>Breathable upper, locked-in heel</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 50 }}>
        <h2>You may also like</h2>
        <div className="grid">
          {related.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 90} />)}
        </div>
      </div>
    </section>
  );
}
