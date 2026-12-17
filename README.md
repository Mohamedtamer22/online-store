<div align="center">
  <img src="assets/images/logo.png" alt="NOVA Store logo" width="150" />
  <h1>NOVA Store</h1>
  <p><strong>A modern fashion storefront built for a seamless shopping experience.</strong></p>
  <p>Responsive interface · Dynamic catalogue · Product discovery · Shopping bag · Wishlist</p>
  <p>
    <img src="https://img.shields.io/badge/HTML5-semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/SCSS-modular-CF649A?style=for-the-badge&logo=sass&logoColor=white" alt="SCSS" />
    <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript" />
  </p>
  <p>
    <a href="https://github.com/Mohamedtamer22/online-store">
      <img src="https://img.shields.io/github/stars/Mohamedtamer22/online-store?style=flat-square&logo=github" alt="GitHub stars" />
    </a>
    <a href="https://github.com/Mohamedtamer22/online-store/network/members">
      <img src="https://img.shields.io/github/forks/Mohamedtamer22/online-store?style=flat-square" alt="GitHub forks" />
    </a>
    <a href="https://github.com/Mohamedtamer22/online-store/commits/main">
      <img src="https://img.shields.io/github/last-commit/Mohamedtamer22/online-store?style=flat-square" alt="Last commit" />
    </a>
  </p>
</div>

---

## Overview

**NOVA Store** is a responsive fashion e-commerce front-end concept focused on contemporary wardrobe essentials. It brings together a product catalogue, dedicated product pages, shopping bag, wishlist, editorial journal and customer-support pages in one consistent storefront.

The project is built with **semantic HTML5, modular SCSS and vanilla JavaScript**. Product content and client-side interactions are handled in the browser, without a front-end framework or a runtime application dependency.

> **Project status:** This repository contains the storefront interface and client-side interactions. It is not connected to a production commerce backend, payment gateway, authentication service or order-management system. The contact form and order-tracking experience are demonstrations, not live services.

## Highlights

| Area | What is included |
| --- | --- |
| Product catalogue | 41 catalogue entries across men's, women's and gift-card collections |
| Product discovery | Live text search, collection and product-type filters, sorting, and load-more pagination |
| Product details | Dedicated product URLs, colour variants, size selection, quantity controls and related products |
| Shopping bag | Add and remove items, adjust quantities, view subtotal and track progress toward the displayed free-shipping threshold |
| Wishlist | Save favourite products and revisit them from a dedicated page |
| Recently viewed | A recently viewed product section for easier browsing |
| Journal | Editorial listing with category filters and individual article pages |
| Help centre | Searchable, category-filtered FAQs and a demo order-tracking interaction |
| Contact | Client-side validation with clear inline error and success feedback |
| Interface | Responsive layouts, reusable components, toast messages, overlays and reduced-motion considerations |
| Metadata | Page titles, descriptions, Open Graph metadata, theme colour, favicon and robots.txt |

### Catalogue at a glance

The product data currently contains **41 entries**:

| Collection | Entries |
| --- | ---: |
| Men's | 27 |
| Women's | 11 |
| Gift cards | 3 |
| **Total** | **41** |

The catalogue is maintained in one place, so the home page, shop, product pages, recommendations and shopping bag use the same product data.

## Pages

| Page | File | Description |
| --- | --- | --- |
| Home | [index.html](index.html) | Hero sections, featured collections, product highlights and promotional content |
| Shop | [shop.html](shop.html) | Search, collection filters, product-type filters, sorting and load more |
| Product details | [product.html](product.html) | Product information, colourways, sizes, quantity and related items |
| Our story | [about.html](about.html) | Brand story, values and editorial content |
| Contact | [contact.html](contact.html) | Contact information, validated message form and FAQs |
| Help centre | [help.html](help.html) | Searchable support topics, FAQs and demo order tracking |
| Journal | [journal.html](journal.html) | Editorial articles with category filtering |
| Journal article | [post.html](post.html) | Individual article view |
| Wishlist | [wishlist.html](wishlist.html) | Saved products and recommended items |
| Privacy policy | [privacy.html](privacy.html) | Privacy information page |
| Terms | [terms.html](terms.html) | Terms and conditions page |
| Not found | [404.html](404.html) | Custom not-found page |

## Technology stack

| Layer | Technology | Usage |
| --- | --- | --- |
| Structure | HTML5 | Semantic page markup and accessible content structure |
| Styling | SCSS / Sass | Modular stylesheets, design tokens, mixins and reusable components |
| Compiled styles | CSS3 | Browser-ready stylesheet in assets/css/main.css |
| Behaviour | Vanilla JavaScript (ES2015+) | Catalogue rendering, filters, product interactions and browser-side state |
| Icons | Font Awesome 6 | Locally bundled icon stylesheet and webfonts |
| Typography | Inter + Space Grotesk | Google Fonts with system-font fallbacks |
| Development tooling | Node.js, npm and Dart Sass | Style compilation, watch mode and local preview server |

There is no React, Angular, Vue or other front-end framework in this project.

## Getting started

### Requirements

- A modern browser.
- [Node.js](https://nodejs.org/) and npm for the Sass build workflow and the included npm scripts.
- Git to clone the repository.

### 1. Clone the repository

```bash
git clone https://github.com/Mohamedtamer22/online-store.git
cd online-store
```

### 2. Install development dependencies

```bash
npm install
```

### 3. Build the stylesheet

```bash
npm run build:css
```

This compiles assets/scss/main.scss into assets/css/main.css.

### 4. Start the local preview server

```bash
npm start
```

Open the local URL printed by the server in your browser.

### Alternative: run without npm

The repository already includes the compiled CSS. You can use Python's built-in static server instead:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

You can also open index.html directly in a browser, although using a local server is the recommended way to preview a static website.

## Development commands

| Command | Description |
| --- | --- |
| npm start | Starts a local static preview using npx serve . |
| npm run build:css | Compiles the SCSS source into the production stylesheet |
| npm run watch:css | Watches SCSS files and recompiles when they change |

### Styling workflow

SCSS source files are located in assets/scss/. **Edit the SCSS files, not the compiled CSS file.**

After changing styles, run:

```bash
npm run build:css
```

For continuous compilation while developing:

```bash
npm run watch:css
```

The main SCSS entry point imports the project layers with Sass @use:

- abstracts/ — design tokens and mixins.
- base/ — reset rules and global styles.
- components/ — buttons, badges, forms, product cards, cart, search, modal and toast styles.
- layout/ — announcement bar, header, page hero and footer.
- pages/ — page-specific styles.

## Project structure

```text
online-store/
├── index.html                  # Home page
├── shop.html                   # Product catalogue and filters
├── product.html                # Dynamic product details
├── about.html                  # Brand story
├── contact.html                # Contact page
├── help.html                   # Help centre
├── journal.html                # Journal listing
├── post.html                   # Individual journal article
├── wishlist.html               # Saved products
├── privacy.html                # Privacy policy
├── terms.html                  # Terms and conditions
├── 404.html                    # Not-found page
├── robots.txt
├── package.json                # npm scripts and Sass dependency
├── README.md
└── assets/
    ├── css/
    │   ├── main.css            # Compiled stylesheet
    │   └── all.min.css         # Local Font Awesome stylesheet
    ├── js/
    │   ├── products.js         # Single source of truth for products
    │   ├── app.js              # Shared UI, cart, wishlist and storage logic
    │   ├── shop.js             # Catalogue filters, search, sorting and URL state
    │   ├── product.js          # Product details and product interactions
    │   ├── wishlist.js         # Wishlist page rendering
    │   ├── contact.js          # Contact form validation and demo feedback
    │   ├── help.js             # Help-centre search, filters and demo tracker
    │   ├── journal-data.js     # Journal article data
    │   ├── journal.js          # Journal listing and category filters
    │   └── post.js             # Individual journal article rendering
    ├── scss/
    │   ├── abstracts/          # Variables, mixins and Sass exports
    │   ├── base/               # Reset and global base styles
    │   ├── components/         # Reusable interface components
    │   ├── layout/             # Shared page layout
    │   ├── pages/              # Page-specific styles
    │   └── main.scss           # Sass entry point
    ├── images/
    │   ├── products/           # Product photography and gift-card artwork
    │   ├── banner/             # Promotional and hero imagery
    │   ├── about/              # About-page imagery
    │   ├── blog/               # Journal imagery
    │   ├── features/           # Feature illustrations
    │   ├── people/             # Testimonial portraits
    │   └── pay/                # Payment-method artwork
    └── webfonts/               # Locally bundled Font Awesome webfonts
```

## Application architecture

### Product catalogue

assets/js/products.js defines window.PRODUCTS, the central catalogue consumed by the rest of the storefront.

Each product record can include:

- Identity: id, name, brand.
- Classification: category, type and family.
- Presentation: image, color, swatches, badge and featured.
- Pricing: price, optional oldPrice, rating and reviews.
- Product information: description, fabric, fit, care and details.
- Shopping information: sizes, stock, isNew and tags.

To add or edit products, update the catalogue in assets/js/products.js. Keep product IDs unique because they are used by product links and browser-side shopping data.

### Shared JavaScript layer

assets/js/app.js contains the shared storefront functionality and exposes a small API through window.NovaStore. Page-specific scripts use this shared layer instead of duplicating common product-card, cart, wishlist and UI logic.

The typical script loading order is:

```text
products.js
    ↓
app.js
    ↓
Page-specific script (shop.js, product.js, contact.js, ...)
```

### Browser storage

The shopping bag, wishlist and recently viewed products are stored locally in the visitor's browser using localStorage.

| Key | Purpose |
| --- | --- |
| nova:cart:v1 | Shopping-bag items |
| nova:wishlist:v1 | Saved product IDs |
| nova:recent:v1 | Recently viewed product IDs |

This is browser-local demo state. It is not synchronised between devices and is not stored in a server-side customer account.

### Shop URL state

The shop page keeps its main browsing state in the URL, making filtered views shareable and restorable after refresh.

| Parameter | Purpose | Example |
| --- | --- | --- |
| category | Select a collection | ?category=men |
| filter | Apply a collection filter | ?filter=sale |
| type | Select a product type | ?type=overshirts |
| q | Search the catalogue | ?q=linen |
| sort | Select a sorting mode | ?sort=featured |

Examples:

- shop.html?category=women
- shop.html?category=gifts
- shop.html?filter=new
- shop.html?filter=sale&q=linen
- shop.html?type=overshirts

The page updates the URL as the visitor changes filters, search terms or sorting options.

## Customization

### Update the design system

Edit the design tokens in:

```text
assets/scss/abstracts/_variables.scss
```

This file centralises the main colour palette, typography, layout widths, spacing, radii, shadows and transition values. Rebuild the CSS after making changes.

### Update products

Edit:

```text
assets/js/products.js
```

Keep each product's id unique and make sure its image path points to a file inside assets/images/.

### Update journal content

Journal entries are maintained in:

```text
assets/js/journal-data.js
```

The journal listing and article page read from this shared data source.

### Update images

Replace or add assets in the relevant assets/images/ subfolder. Keep filenames and relative paths in sync with the references in the HTML, SCSS and JavaScript files.

### Change the shopping-bag shipping target

The shopping-bag progress indicator uses FREE_SHIPPING_THRESHOLD in assets/js/app.js. The current interface value is **$75**. Update any related page copy if you change it.

## Current limitations

NOVA Store is currently a **static front-end project**. The following capabilities are not connected to production services:

- No backend API, database or server-side product inventory.
- No user registration, login or customer accounts.
- No payment gateway, real checkout or order processing.
- The contact form validates fields in the browser and displays simulated submission feedback; it does not send a message to an inbox or API.
- The help-centre order tracker is a demo interaction, not a live shipment lookup.
- Cart, wishlist and recently viewed data remain in the current browser's local storage.

These integrations can be added later without misrepresenting the current front-end behaviour.

## Browser support and accessibility

The interface is designed for modern browsers on desktop and mobile. The codebase includes semantic HTML, responsive layouts, accessible labels and ARIA state where applicable, visible focus treatment and reduced-motion considerations.

Google Fonts are loaded from the Google Fonts service. System font fallbacks are defined for environments where those fonts cannot be reached.

## Credits

- **Design and development credit:** [Ahmed ShaToT](https://www.linkedin.com/in/ahmedsamyop/)
- **Icons:** [Font Awesome](https://fontawesome.com/) — bundled locally.
- **Fonts:** [Google Fonts](https://fonts.google.com/) — Inter and Space Grotesk.

---

<div align="center">
  <p><strong>NOVA Store</strong> · A front-end fashion storefront concept</p>
  <p><a href="https://github.com/Mohamedtamer22/online-store">View repository on GitHub</a></p>
</div>
