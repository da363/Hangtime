import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();
  const cls = ({ isActive }) => (isActive ? "on" : "");
  return (
    <nav>
      <div className="wrap">
        <Link to="/" className="logo disp">Hang<i>time</i></Link>
        <div className="links">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/shop" className={cls}>Shop</NavLink>
          <NavLink to="/cart" className={cls}>
            Cart{count > 0 && <span className="badge" key={count}>{count}</span>}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
