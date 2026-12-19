import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard";
import { products, featuredIds, heroImg, story1, story2 } from "../data/products";

const words = ["Own the paint", "Hang in the air", "Run the floor"];
const perks = [
  ["Free delivery over ₦150,000", "Fast, tracked, to your door."],
  ["30-day returns", "Wrong size? Swap it, no stress."],
  ["Pay on delivery", "Available in major cities."],
];

export default function Home() {
  const ticker = [...words, ...words, ...words, ...words];
  return (
    <>
      <header className="hero">
        <img src={heroImg} alt="Basketball shoes beside a ball" />
        <div className="wrap">
          <h1>Own the<br />paint.</h1>
          <p>Basketball shoes built for the cut, the jump and the landing. Pick your pair, lace up, and play.</p>
          <div className="btns">
            <Link to="/shop" className="btn">Shop shoes</Link>
            <Link to="/product/6" className="btn ghost">See the Nightfall Elite</Link>
          </div>
        </div>
      </header>

      <div className="mq" aria-hidden="true">
        <div className="disp">{ticker.map((w, i) => <span key={i}>{w}  •  </span>)}</div>
      </div>

      <section>
        <div className="wrap">
          <h2>Fresh on court</h2>
          <div className="grid">
            {featuredIds.map((id, i) => <ProductCard key={id} product={products[id]} delay={i * 90} />)}
          </div>
          <div style={{ marginTop: 28 }}><Link to="/shop" className="btn ghost">View all shoes</Link></div>
        </div>
      </section>

      <section style={{ background: "var(--card)" }}>
        <div className="wrap split">
          <Reveal>
            <h2>Made for the pivot</h2>
            <p style={{ color: "var(--mute)" }}>Every pair is tested on real courts by real players. Grip that bites, cushioning that lasts all four quarters.</p>
            <div className="perks">
              {perks.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="pics">
              <img src={story1} alt="Player dribbling low" />
              <img src={story2} alt="Player crossing over" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
