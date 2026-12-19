# Hangtime – basketball shoe store (React + Vite)

## Run it
```
npm install
npm run dev
```
Open the address Vite prints (usually http://localhost:5173).

## Build for production
```
npm run build
npm run preview
```
Upload the `dist` folder to Vercel, Netlify or any static host.
For Netlify/Vercel, add a rewrite so every path serves `index.html` (the site uses client-side routes like /shop).

## Where things are
- `src/data/products.js` – shoe names, prices, descriptions, images. Edit this to change your catalogue.
- `src/assets/` – your images (resized).
- `src/pages/` – Home, Shop, Product, Cart.
- `src/components/` – Navbar, Layout, ProductCard, Reveal, Footer.
- `src/context/CartContext.jsx` – cart state (saved in localStorage).
- `src/styles.css` – all styling. Colours are CSS variables at the top.

Checkout is a demo: no real payment is taken. Promo code: HANG10.
