import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { fmt } from "../data/products";

export default function ProductCard({ product, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <Link to={`/product/${product.id}`} className="card">
        <div className="imgbox">
          <img src={product.img} alt={product.name} loading="lazy" />
          <span className="tag">{product.cat}</span>
        </div>
        <div className="cinfo">
          <b>{product.name}</b>
          <span>{fmt(product.price)}</span>
        </div>
      </Link>
    </Reveal>
  );
}
