import tidal from "../assets/tidal-mid.jpg";
import cloud from "../assets/cloudbreak.jpg";
import violet from "../assets/violet-drift.jpg";
import blue from "../assets/bluebolt-low.jpg";
import candy from "../assets/candy-court.jpg";
import volt from "../assets/voltage-pink.jpg";
import night from "../assets/nightfall-elite.jpg";
import black from "../assets/blackout-strike.jpg";
import flamingo from "../assets/flamingo-flight.jpg";

export { default as heroImg } from "../assets/hero.jpg";
export { default as story1 } from "../assets/story-1.jpg";
export { default as story2 } from "../assets/story-2.jpg";

export const products = [
  { name: "Tidal Mid", price: 72000, cat: "Forward", img: tidal, desc: "A mid-cut with a wave-print upper and a wide base for hard cuts." },
  { name: "Cloudbreak", price: 85000, cat: "Guard", img: cloud, desc: "Light, bouncy and quick off the first step. Built for fast guards." },
  { name: "Violet Drift", price: 98000, cat: "Guard", img: violet, desc: "Low-cut freedom with a sculpted upper that locks the heel down." },
  { name: "Bluebolt Low", price: 64000, cat: "Guard", img: blue, desc: "Electric blue, sharp traction and a snug fit for tight handles." },
  { name: "Candy Court", price: 79000, cat: "Guard", img: candy, desc: "Soft colours, serious cushioning. Comfortable from warm-up to final buzzer." },
  { name: "Voltage Pink", price: 69000, cat: "Guard", img: volt, desc: "Lightning-strike side panels and a springy forefoot." },
  { name: "Nightfall Elite", price: 135000, cat: "Forward", img: night, desc: "Our top performer. Deep purple, max support, built for the playoffs." },
  { name: "Blackout Strike", price: 92000, cat: "Big", img: black, desc: "A planted, stable platform for rebounds and screens." },
  { name: "Flamingo Flight", price: 120000, cat: "Guard", img: flamingo, desc: "Hot pink, high energy, with a lightweight foam that returns every jump." },
].map((p, id) => ({ ...p, id }));

export const featuredIds = [6, 8, 1, 4];
export const sizes = [39, 40, 41, 42, 43, 44, 45, 46];
export const categories = ["All", "Guard", "Forward", "Big"];
export const fmt = (n) => "₦" + n.toLocaleString("en-NG");
