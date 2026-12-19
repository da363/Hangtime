import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";

export default function Shop() {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("new");

  const list = useMemo(() => {
    const l = products.filter((p) => cat === "All" || p.cat === cat);
    if (sort === "lo") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "hi") return [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cat, sort]);

  return (
    <section>
      <div className="wrap">
        <h2>All shoes</h2>
        <div className="chips">
          {categories.map((c) => (
            <button key={c} className={"chip" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}</button>
          ))}
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="new">Featured</option>
            <option value="lo">Price: low to high</option>
            <option value="hi">Price: high to low</option>
          </select>
        </div>
        <div className="grid" key={cat + sort}>
          {list.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 60} />)}
        </div>
      </div>
    </section>
  );
}
