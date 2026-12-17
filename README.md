# NOVA Store — E-Commerce Front-End

A modern, responsive and accessible storefront built with **vanilla HTML, modern SCSS and JavaScript** — no frameworks, no build-time dependencies at runtime. NOVA is a global fashion essentials brand (Cairo-based, shipping to 40+ countries) with a complete shopping flow: catalogue, live search, filters, sorting, a persistent shopping bag and a validated contact experience.

---

## Highlights

- **4 polished pages** — Home, Shop, About and Contact — sharing one consistent design system.
- **Working shopping bag** — slide-over drawer with quantity controls, remove, live subtotal, free-shipping progress bar (threshold **$75**) and persistence via `localStorage`.
- **15-product catalogue** — rendered dynamically from a single source of truth (`assets/js/products.js`), with badges (New, Bestseller, Limited, `-XX%` sale), ratings and pricing.
- **Smart shop page** — category chips with live counts (All, Men, Women, New in, Sale), instant search, five sort options, shareable URL state (`?category=`, `?filter=`, `?q=`) and an empty state with "Clear filters".
- **Micro-interactions** — toast notifications, copy-to-clipboard coupon (`NOVA15`), sticky header, scroll-reveal animations, back-to-top button.
- **Accessible by default** — skip link, semantic landmarks, ARIA states, visible focus rings, keyboard support (focus trapping in the cart drawer, `Esc` to close overlays), `prefers-reduced-motion` support.
- **SEO-ready** — descriptive titles and meta descriptions, Open Graph / Twitter cards, theme-color, custom SVG favicon, `robots.txt`.
- **Validated forms** — inline errors on the contact form, simulated submission feedback (ready to connect to a backend) and a newsletter signup with confirmation.

---

## Tech Stack

| Layer | Tools |
| --- | --- |
| Markup | HTML5 (semantic, ARIA) |
| Styling | SCSS modules (`@use` / `@forward`) compiled to a single `assets/css/main.css` |
| Scripting | Vanilla JavaScript (ES2015+, IIFE modules, no dependencies) |
| Icons | Font Awesome 6 (local, `assets/css/all.min.css` + `assets/webfonts/`) |
| Fonts | Google Fonts — **Space Grotesk** (display) & **Inter** (body), system fallbacks |
| Tooling | Dart Sass (`sass`), optional `npx serve` for a local server |

---

## Project Structure

```text
online-store-main/
├── index.html                  # Home — hero, featured products, edits, offer, new arrivals, testimonials, newsletter
├── shop.html                   # Shop — search, filter chips, sort, product grid, empty state
├── about.html                  # About — story, stats band, values, CTA
├── contact.html                # Contact — info cards, validated form, FAQ accordion, map
├── robots.txt
├── package.json                # Scripts for SCSS build/watch and local preview
├── assets/
│   ├── css/
│   │   ├── main.css            # Compiled stylesheet (generated — do not edit by hand)
│   │   └── all.min.css         # Font Awesome (local)
│   ├── js/
│   │   ├── products.js         # Product catalogue (window.PRODUCTS)
│   │   ├── app.js              # Shared logic: cart, drawer, toasts, nav, reveal, forms
│   │   ├── shop.js             # Shop filtering, search, sorting & URL sync
│   │   └── contact.js          # Contact form validation & submission feedback
│   ├── scss/
│   │   ├── main.scss           # Entry point (loads all partials)
│   │   ├── abstracts/          # Design tokens (_variables) & mixins
│   │   ├── base/               # Reset & global typography/layout primitives
│   │   ├── components/         # Buttons, badges, forms, product card, toast, cart
│   │   ├── layout/             # Announcement, header, page hero, footer
│   │   └── pages/              # Home, shop, about, contact
│   ├── images/                 # Product photos, banners, people, payments, favicon
│   └── webfonts/               # Font Awesome font files
└── README.md
```

---

## Getting Started

### Option 1 — Just open it

Open `index.html` directly in any modern browser. Everything (including the cart via `localStorage`) works from the file system.

### Option 2 — Local server (recommended)

```bash
npm start          # runs: npx serve .
# or: python -m http.server 3000
```

Then visit the URL shown in the terminal.

### Editing styles

Source styles live in `assets/scss/`. Never edit `assets/css/main.css` directly — change the SCSS partials and rebuild:

```bash
npm install        # installs Dart Sass locally (one time)
npm run build:css  # compile assets/scss/main.scss → assets/css/main.css
npm run watch:css  # recompile automatically on every save
```

If you prefer not to install anything, `npx sass assets/scss/main.scss assets/css/main.css --style=expanded --no-source-map` works too.

---

## Customization Guide

### 1. Design tokens

All colours, typography, spacing, radii, shadows and z-index values live in `assets/scss/abstracts/_variables.scss`.

```scss
$brand: #0f766e;        // primary brand teal
$brand-bright: #14b8a6; // highlights & accents
$accent: #f97316;       // sale badges & cart counter
$ink: #0b1220;          // headings & dark surfaces
```

Change a token, rebuild, and every page updates consistently.

### 2. Products

Edit `assets/js/products.js`. Each product supports:

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Unique slug used for cart storage |
| `name` | string | Displayed on cards, bag and search |
| `brand` | string | Shown above the product name |
| `category` | `"men" \| "women"` | Powers category filters |
| `price` | number | Current price in USD |
| `oldPrice` | number (optional) | Enables the sale badge, strike-through price and **Sale** filter |
| `rating` / `reviews` | number | Displayed as stars and review count |
| `image` | string | Relative path to the image |
| `badge` | string (optional) | e.g. `Bestseller`, `Limited` (ignored when on sale or new) |
| `isNew` | boolean | Shows **New** badge and powers the **New in** filter |
| `featured` | boolean | Included in the home "Featured products" grid |

Home sections use data attributes — `<div class="product-grid" data-collection="featured" data-limit="8">` and `data-collection="new"`. The shop filter chip counts update automatically.

### 3. Free-shipping threshold & coupon

- Threshold: `FREE_SHIPPING_THRESHOLD` in `assets/js/app.js` (default `$75`). Update the copy in the announcement bar and product notes to match.
- Coupon: the copy button uses `data-copy="NOVA15"` in `index.html`.

### 4. Cart storage

The bag is stored under the `localStorage` key `nova:cart:v1` as `[{ "id": "product-id", "qty": 2 }]`. Stored data is validated against the catalogue on load, so stale or tampered entries are safely ignored.

### 5. Contact form

`assets/js/contact.js` validates the form client-side and simulates a request. To go live, replace the `window.setTimeout(...)` block inside the submit handler with a `fetch()` call to your endpoint (Formspree, Netlify Forms, your own API, etc.).

### 6. Images

All imagery lives in `assets/images/`:

- `products/` — product photography
- `banner/` — page hero, promo cards, offer band & CTA backgrounds
- `about/` — story illustration and inner-page banner
- `people/` — testimonial avatars
- `pay/` — payment method logos

SCSS references images relative to the compiled CSS (`../images/...`), matching `assets/css/main.css`.

---

## JavaScript Architecture

`app.js` exposes a small public API on `window.NovaStore` for page-specific scripts:

```js
window.NovaStore = {
  products,
  productById,
  formatPrice,
  escapeHtml,
  renderProductCard,
  observeReveals,
  showToast,
  addToCart,
  openCart,
  closeCart,
};
```

Load order on every page: `products.js` → `app.js` → optional page script (`shop.js` or `contact.js`).

---

## URL Parameters (Shop)

| URL | Result |
| --- | --- |
| `shop.html` | All 15 products |
| `shop.html?category=men` | Men's collection (11 products) |
| `shop.html?category=women` | Women's collection (4 products) |
| `shop.html?filter=new` | New arrivals (4 products) |
| `shop.html?filter=sale` | Sale items (6 products) |
| `shop.html?q=linen` | Live search for "linen" |

Filter and search state is kept in sync with the address bar via `history.replaceState`, so links are shareable and survive a refresh.

---

## Browser Support

Latest two versions of Chrome, Edge, Firefox and Safari (desktop and mobile). The site degrades gracefully without JavaScript: all navigation, content and contact details remain accessible; dynamic product grids and the cart require JavaScript.

---

## Credits

- **Design & development** — [Ahmed ShaToT](https://www.linkedin.com/in/ahmedsamyop/)
- **Icons** — [Font Awesome](https://fontawesome.com/) (Free, bundled locally)
- **Fonts** — [Google Fonts](https://fonts.google.com/) — Space Grotesk & Inter

> This is a front-end demo storefront. The checkout flow is intentionally simulated — no payment provider is connected and no orders are processed.
