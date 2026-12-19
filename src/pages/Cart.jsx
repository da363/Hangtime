import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products, fmt } from "../data/products";

const FREE_DELIVERY_FROM = 150000;
const DELIVERY_FEE = 3500;

export default function Cart() {
  const { cart, setQty, remove, clear } = useCart();
  const [promo, setPromo] = useState("");
  const [promoOk, setPromoOk] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [order, setOrder] = useState(null);

  const lines = cart.map((l) => ({ ...l, product: products[l.id] }));
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const discount = promoOk ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = subtotal - discount + delivery;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const placeOrder = (e) => {
    e.preventDefault();
    setOrder({ name: form.name.split(" ")[0], no: "HT-" + Math.floor(10000 + Math.random() * 89999) });
    clear();
  };

  if (order) {
    return (
      <div className="wrap done">
        <svg className="chk" viewBox="0 0 84 84"><circle cx="42" cy="42" r="38" /><path d="M26 44l11 11 22-24" /></svg>
        <h2>Order placed</h2>
        <p>Thanks, {order.name}. Your order <b>{order.no}</b> is on its way. This is a demo, so no payment was taken.</p>
        <Link to="/shop" className="btn">Keep shopping</Link>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <div className="wrap empty">
        <h2>Your cart is empty</h2>
        <p style={{ color: "var(--mute)" }}>Add a pair and it will show up here.</p>
        <Link to="/shop" className="btn">Shop shoes</Link>
      </div>
    );
  }

  return (
    <section>
      <div className="wrap">
        <h2>Your cart</h2>
        <div className="cart">
          <div>
            {lines.map((l, i) => (
              <div className="line" key={l.id + "-" + l.size} style={{ animationDelay: i * 70 + "ms" }}>
                <img src={l.product.img} alt={l.product.name} />
                <div>
                  <b>{l.product.name}</b>
                  <div><small>EU {l.size} · {fmt(l.product.price)}</small></div>
                  <div className="qty" style={{ marginTop: 8 }}>
                    <button aria-label="Less" onClick={() => setQty(l, l.qty - 1)}>−</button>
                    <span>{l.qty}</span>
                    <button aria-label="More" onClick={() => setQty(l, l.qty + 1)}>+</button>
                  </div>
                  <div><button className="rm" onClick={() => remove(l)}>Remove</button></div>
                </div>
                <b>{fmt(l.product.price * l.qty)}</b>
              </div>
            ))}
          </div>

          <form className="box" onSubmit={placeOrder}>
            <div className="r"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
            {promoOk && <div className="r" style={{ color: "var(--acc)" }}><span>Promo HANG10</span><span>−{fmt(discount)}</span></div>}
            <div className="r"><span>Delivery</span><span>{delivery ? fmt(delivery) : "Free"}</span></div>
            <div className="r t"><span>Total</span><span>{fmt(total)}</span></div>

            <label htmlFor="promo" style={{ display: "block", marginTop: 14 }}>Promo code (try HANG10)</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input id="promo" value={promo} onChange={(e) => setPromo(e.target.value)} />
              <button type="button" className="btn ghost" style={{ margin: "5px 0 10px", padding: "0 14px" }}
                onClick={() => setPromoOk(promo.trim().toUpperCase() === "HANG10")}>Apply</button>
            </div>

            <label htmlFor="name">Full name</label>
            <input id="name" required value={form.name} onChange={set("name")} />
            <label htmlFor="phone">Phone</label>
            <input id="phone" type="tel" required value={form.phone} onChange={set("phone")} />
            <label htmlFor="address">Delivery address</label>
            <input id="address" required value={form.address} onChange={set("address")} />
            <button className="btn" style={{ width: "100%" }}>Place order · {fmt(total)}</button>
          </form>
        </div>
      </div>
    </section>
  );
}
