import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { useCart } from "../context/CartContext";

export default function Layout() {
  const { pathname } = useLocation();
  const { toast } = useCart();

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  // product pages share one key so switching between shoes doesn't replay the page fade
  const key = pathname.startsWith("/product") ? "product" : pathname;

  return (
    <>
      <Navbar />
      <main key={key} className="page"><Outlet /></main>
      <footer>
        <div className="wrap">© 2026 Hangtime. Demo store: no real payments.</div>
      </footer>
      {toast && (
        <div className="toast" key={toast.key} role="status">
          {toast.msg} · <Link to="/cart" style={{ textDecoration: "underline" }}>View cart</Link>
        </div>
      )}
    </>
  );
}
