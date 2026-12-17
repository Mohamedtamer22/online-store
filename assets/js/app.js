/**
 * NOVA Store — shared application logic
 * Navigation, cart drawer, wishlist, search, reveals, sliders and forms.
 */
(function () {
  "use strict";

  const PRODUCTS = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const productById = new Map(PRODUCTS.map((product) => [product.id, product]));

  const CART_KEY = "nova:cart:v1";
  const WISHLIST_KEY = "nova:wishlist:v1";
  const RECENT_KEY = "nova:recent:v1";
  const FREE_SHIPPING_THRESHOLD = 75;
  const MAX_QTY = 99;
  const MAX_RECENT = 8;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const numberFormatter = new Intl.NumberFormat("en-US");

  const formatPrice = (value) => currencyFormatter.format(value);
  const formatNumber = (value) => numberFormatter.format(value);

  const escapeHtml = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[char])
    );

  function readStorage(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Storage can be unavailable (private mode / file protocol).
    }
  }

  function isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      target.isContentEditable
    );
  }

  function defaultSize(product) {
    if (!Array.isArray(product.sizes) || !product.sizes.length) return "";
    if (product.sizes.includes("M")) return "M";
    return product.sizes[0];
  }

  function productColor(product) {
    return (product && product.color && product.color.name) || "";
  }

  function colorHexFor(product, name) {
    if (product && product.color && product.color.name === name) {
      return product.color.hex || "#64748b";
    }
    const match =
      product &&
      Array.isArray(product.swatches) &&
      product.swatches.find((swatch) => swatch.name === name);
    return (match && match.hex) || "#64748b";
  }

  function typeLabel(type) {
    return (
      {
        tops: "Shirts & tops",
        overshirts: "Overshirts",
        bottoms: "Bottoms",
        gifts: "Gift cards",
      }[type] || "Essentials"
    );
  }

  // ---------------------------------------------------------------------------
  // Cart state
  // ---------------------------------------------------------------------------
  function lineKey(item) {
    return `${item.id}~${item.size || ""}~${item.color || ""}`;
  }

  function encodeKey(key) {
    return encodeURIComponent(key);
  }

  function decodeKey(key) {
    try {
      return decodeURIComponent(key);
    } catch (error) {
      return key;
    }
  }

  function normalizeCart(raw) {
    if (!Array.isArray(raw)) return [];
    const merged = new Map();

    raw.forEach((entry) => {
      if (!entry || !productById.has(entry.id)) return;
      const product = productById.get(entry.id);
      const size =
        Array.isArray(product.sizes) && product.sizes.includes(entry.size)
          ? entry.size
          : defaultSize(product);
      const color =
        typeof entry.color === "string" && entry.color
          ? entry.color
          : productColor(product);
      const item = {
        id: entry.id,
        size,
        color,
        qty: Math.min(
          MAX_QTY,
          Math.max(1, Number.parseInt(entry.qty, 10) || 1)
        ),
      };
      const key = lineKey(item);
      const existing = merged.get(key);
      if (existing) {
        existing.qty = Math.min(MAX_QTY, existing.qty + item.qty);
      } else {
        merged.set(key, item);
      }
    });

    return Array.from(merged.values());
  }

  function readCart() {
    return normalizeCart(readStorage(CART_KEY));
  }

  function saveCart(cart) {
    writeStorage(CART_KEY, cart);
  }

  function getCartTotals(cart) {
    return cart.reduce(
      (totals, item) => {
        const product = productById.get(item.id);
        if (!product) return totals;
        return {
          count: totals.count + item.qty,
          subtotal: totals.subtotal + product.price * item.qty,
        };
      },
      { count: 0, subtotal: 0 }
    );
  }

  // ---------------------------------------------------------------------------
  // Wishlist & recently viewed
  // ---------------------------------------------------------------------------
  function readWishlist() {
    const raw = readStorage(WISHLIST_KEY);
    if (!Array.isArray(raw)) return [];
    return raw.filter((id) => productById.has(id));
  }

  function saveWishlist(ids) {
    writeStorage(WISHLIST_KEY, ids);
  }

  function isWishlisted(id) {
    return readWishlist().includes(id);
  }

  function toggleWishlist(id) {
    if (!productById.has(id)) return false;
    const ids = readWishlist();
    const index = ids.indexOf(id);
    let added = false;

    if (index === -1) {
      ids.unshift(id);
      added = true;
    } else {
      ids.splice(index, 1);
    }

    saveWishlist(ids);
    updateWishlistUI();
    window.dispatchEvent(
      new CustomEvent("nova:wishlist-change", { detail: { id, added } })
    );
    return added;
  }

  function clearWishlist() {
    saveWishlist([]);
    updateWishlistUI();
    window.dispatchEvent(
      new CustomEvent("nova:wishlist-change", { detail: { cleared: true } })
    );
  }

  function readRecentlyViewed() {
    const raw = readStorage(RECENT_KEY);
    if (!Array.isArray(raw)) return [];
    return raw.filter((id) => productById.has(id));
  }

  function addToRecentlyViewed(id) {
    if (!productById.has(id)) return;
    const ids = readRecentlyViewed().filter((entry) => entry !== id);
    ids.unshift(id);
    writeStorage(RECENT_KEY, ids.slice(0, MAX_RECENT));
  }

  function getRecentlyViewed(excludeId) {
    return readRecentlyViewed()
      .filter((id) => id !== excludeId)
      .map((id) => productById.get(id))
      .filter(Boolean);
  }

  // ---------------------------------------------------------------------------
  // Cart markup
  // ---------------------------------------------------------------------------
  function cartItemMarkup(item) {
    const product = productById.get(item.id);
    if (!product) return "";
    const name = escapeHtml(product.name);
    const key = encodeKey(lineKey(item));
    const options = [];

    if (item.size) {
      options.push(
        `<span class="cart-item__option-tag">Size: ${escapeHtml(item.size)}</span>`
      );
    }
    if (item.color) {
      options.push(
        `<span class="cart-item__option-tag"><span class="cart-item__option-dot" style="--dot:${colorHexFor(
          product,
          item.color
        )}" aria-hidden="true"></span>${escapeHtml(item.color)}</span>`
      );
    }

    return `
      <div class="cart-item" data-cart-line="${key}">
        <div class="cart-item__media">
          <img src="${product.image}" alt="${name}" width="78" height="78" loading="lazy" />
        </div>
        <div class="cart-item__info">
          <div class="cart-item__top">
            <h3 class="cart-item__name">${name}</h3>
            <button type="button" class="cart-item__remove" data-cart-remove="${key}" aria-label="Remove ${name} from bag">
              <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
          ${options.length ? `<div class="cart-item__options">${options.join("")}</div>` : ""}
          <p class="cart-item__price">${formatPrice(product.price)}</p>
          <div class="cart-item__controls">
            <div class="cart-item__qty" role="group" aria-label="Quantity for ${name}">
              <button type="button" data-cart-dec="${key}" aria-label="Decrease quantity of ${name}">
                <i class="fa-solid fa-minus" aria-hidden="true"></i>
              </button>
              <span aria-live="polite">${item.qty}</span>
              <button type="button" data-cart-inc="${key}" aria-label="Increase quantity of ${name}">
                <i class="fa-solid fa-plus" aria-hidden="true"></i>
              </button>
            </div>
            <span class="cart-item__line-total">${formatPrice(product.price * item.qty)}</span>
          </div>
        </div>
      </div>`;
  }

  function updateCartUI() {
    const cart = readCart();
    const { count, subtotal } = getCartTotals(cart);

    const badge = document.getElementById("cart-count");
    const titleCount = document.getElementById("cart-title-count");
    const itemsEl = document.getElementById("cart-items");
    const footerEl = document.getElementById("cart-footer");
    const subtotalEl = document.getElementById("cart-subtotal");
    const shipMessageEl = document.getElementById("ship-message");
    const shipFillEl = document.getElementById("ship-fill");

    if (badge) {
      badge.textContent = count > 99 ? "99+" : String(count);
      badge.hidden = count === 0;
    }
    if (titleCount) titleCount.textContent = String(count);

    if (itemsEl) {
      if (cart.length === 0) {
        itemsEl.innerHTML = `
          <div class="cart-drawer__empty">
            <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
            <h3>Your bag is empty</h3>
            <p>Looks like you haven&rsquo;t added anything yet. Explore the collection to find something you love.</p>
            <a href="./shop.html" class="btn btn--primary btn--sm" data-close-cart>Start shopping</a>
          </div>`;
      } else {
        itemsEl.innerHTML = cart.map(cartItemMarkup).join("");
      }
    }

    if (footerEl) footerEl.hidden = cart.length === 0;
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);

    if (shipMessageEl) {
      const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
      shipMessageEl.innerHTML =
        remaining === 0
          ? '<i class="fa-solid fa-truck-fast" aria-hidden="true"></i><span>You&rsquo;ve unlocked <strong>free shipping</strong>!</span>'
          : `<i class="fa-solid fa-truck-fast" aria-hidden="true"></i><span>Add <strong>${formatPrice(
              remaining
            )}</strong> more to unlock free shipping.</span>`;
    }

    if (shipFillEl) {
      const progress = Math.min(
        100,
        (subtotal / FREE_SHIPPING_THRESHOLD) * 100
      );
      shipFillEl.style.width = `${progress}%`;
    }
  }

  function addToCart(id, qty = 1, options = {}) {
    const product = productById.get(id);
    if (!product) return null;

    const size =
      Array.isArray(product.sizes) && product.sizes.includes(options.size)
        ? options.size
        : defaultSize(product);
    const color =
      typeof options.color === "string" && options.color
        ? options.color
        : productColor(product);
    const item = {
      id,
      size,
      color,
      qty: Math.min(MAX_QTY, Math.max(1, Number.parseInt(qty, 10) || 1)),
    };

    const cart = readCart();
    const key = lineKey(item);
    const existing = cart.find((entry) => lineKey(entry) === key);

    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + item.qty);
    } else {
      cart.push(item);
    }

    saveCart(cart);
    updateCartUI();
    return { product, item };
  }

  function changeQty(encodedKey, delta) {
    const key = decodeKey(encodedKey);
    const cart = readCart();
    const item = cart.find((entry) => lineKey(entry) === key);
    if (!item) return;

    item.qty += delta;
    const next = cart.filter((entry) => entry.qty > 0);
    next.forEach((entry) => {
      entry.qty = Math.min(MAX_QTY, entry.qty);
    });

    saveCart(next);
    updateCartUI();
  }

  function removeFromCart(encodedKey) {
    const key = decodeKey(encodedKey);
    saveCart(readCart().filter((item) => lineKey(item) !== key));
    updateCartUI();
  }

  // ---------------------------------------------------------------------------
  // Wishlist UI
  // ---------------------------------------------------------------------------
  function updateWishlistUI() {
    const ids = readWishlist();
    const badge = document.getElementById("wishlist-count");

    if (badge) {
      badge.textContent = ids.length > 99 ? "99+" : String(ids.length);
      badge.hidden = ids.length === 0;
    }

    document.querySelectorAll("[data-wishlist-toggle]").forEach((button) => {
      const id = button.getAttribute("data-wishlist-toggle");
      const active = ids.includes(id);
      const product = productById.get(id);
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("is-active", active);
      const icon = button.querySelector("i");
      if (icon) {
        icon.className = active ? "fa-solid fa-heart" : "fa-regular fa-heart";
      }
      if (product) {
        button.setAttribute(
          "aria-label",
          `${active ? "Remove" : "Save"} ${product.name} ${
            active ? "from" : "to"
          } wishlist`
        );
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Product cards
  // ---------------------------------------------------------------------------
  function discountPercent(product) {
    if (!product.oldPrice) return 0;
    return Math.round((1 - product.price / product.oldPrice) * 100);
  }

  function starsMarkup(rating) {
    let markup = "";
    for (let index = 1; index <= 5; index += 1) {
      if (rating >= index - 0.25) {
        markup += '<i class="fa-solid fa-star"></i>';
      } else if (rating >= index - 0.75) {
        markup += '<i class="fa-solid fa-star-half-stroke"></i>';
      } else {
        markup += '<i class="fa-regular fa-star"></i>';
      }
    }
    return markup;
  }

  function badgeMarkup(product) {
    const badges = [];
    if (product.oldPrice) {
      badges.push(
        `<span class="badge badge--sale">-${discountPercent(product)}%</span>`
      );
    }
    if (product.isNew) {
      badges.push('<span class="badge badge--new">New</span>');
    }
    if (product.badge && badges.length < 2) {
      badges.push(
        `<span class="badge badge--best">${escapeHtml(product.badge)}</span>`
      );
    }
    return badges.slice(0, 2).join("");
  }

  function swatchesMarkup(product) {
    const swatches = Array.isArray(product.swatches)
      ? product.swatches.slice(0, 4)
      : [];
    if (swatches.length < 2) return "";

    return `<span class="product-card__swatches" aria-label="Colourways">${swatches
      .map(
        (swatch) =>
          `<a class="product-card__swatch" href="./product.html?id=${encodeURIComponent(
            swatch.id
          )}" style="--swatch:${swatch.hex}" aria-label="View ${escapeHtml(
            swatch.name
          )} colourway"></a>`
      )
      .join("")}</span>`;
  }

  function renderProductCard(product) {
    const name = escapeHtml(product.name);
    const brand = escapeHtml(product.brand);
    const url = `./product.html?id=${encodeURIComponent(product.id)}`;
    const wished = isWishlisted(product.id);

    return `
      <article class="product-card" data-product="${product.id}">
        <div class="product-card__media">
          <div class="product-card__badges">${badgeMarkup(product)}</div>
          <button type="button" class="wish-btn${wished ? " is-active" : ""}" data-wishlist-toggle="${product.id}" aria-pressed="${wished}" aria-label="${wished ? "Remove" : "Save"} ${name} ${wished ? "from" : "to"} wishlist">
            <i class="${wished ? "fa-solid" : "fa-regular"} fa-heart" aria-hidden="true"></i>
          </button>
          <a class="product-card__link" href="${url}" aria-label="View ${name}">
            <img class="product-card__img" src="${product.image}" alt="${name}" width="600" height="600" loading="lazy" decoding="async" />
          </a>
          <span class="product-card__view">View product <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
        </div>
        <div class="product-card__body">
          <p class="product-card__brand">${brand}</p>
          <h3 class="product-card__title"><a href="${url}">${name}</a></h3>
          <div class="product-card__meta">
            <div class="product-card__rating" aria-label="Rated ${product.rating} out of 5 from ${product.reviews} reviews">
              <span class="stars" aria-hidden="true">${starsMarkup(product.rating)}</span>
              <span>${product.rating.toFixed(1)} (${product.reviews})</span>
            </div>
            ${swatchesMarkup(product)}
          </div>
          <div class="product-card__footer">
            <div class="product-card__price">
              <span class="product-card__current">${formatPrice(product.price)}</span>
              ${product.oldPrice ? `<span class="product-card__old">${formatPrice(product.oldPrice)}</span>` : ""}
            </div>
            <button type="button" class="add-btn" data-add-to-cart="${product.id}" aria-label="Quick add ${name} to bag" title="Quick add">
              <i class="fa-solid fa-plus" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderCollections() {
    const collectionMatchers = {
      featured: (product) => product.featured,
      new: (product) => product.isNew,
      sale: (product) => Boolean(product.oldPrice),
      bestsellers: (product) => Boolean(product.badge),
      men: (product) => product.category === "men",
      women: (product) => product.category === "women",
      gifts: (product) => product.category === "gifts",
      tops: (product) => product.type === "tops",
      overshirts: (product) => product.type === "overshirts",
      bottoms: (product) => product.type === "bottoms",
    };

    document.querySelectorAll("[data-collection]").forEach((container) => {
      const type = container.dataset.collection;
      const matcher = collectionMatchers[type];
      let items = matcher ? PRODUCTS.filter(matcher) : PRODUCTS;

      const limit = Number.parseInt(container.dataset.limit, 10);
      if (Number.isFinite(limit) && limit > 0) items = items.slice(0, limit);

      container.innerHTML = items.map(renderProductCard).join("");
    });
  }

  function renderHomeJournal() {
    const grid = document.getElementById("journal-home");
    const posts = Array.isArray(window.JOURNAL_POSTS)
      ? window.JOURNAL_POSTS
      : [];
    if (!grid || !posts.length) return;

    const formatDate = (value) =>
      new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

    grid.innerHTML = posts
      .slice(0, 3)
      .map(
        (post) => `<article class="journal-card" data-reveal>
          <a class="journal-card__media" href="./post.html?slug=${encodeURIComponent(
            post.slug
          )}" aria-label="Read ${escapeHtml(post.title)}">
            <img src="${post.image}" alt="${escapeHtml(
              post.imageAlt
            )}" width="920" height="620" loading="lazy" />
            <span class="journal-card__category">${escapeHtml(
              post.category
            )}</span>
          </a>
          <div class="journal-card__body">
            <div class="journal-card__meta">
              <span>${formatDate(post.date)}</span>
              <span>${post.readTime} min read</span>
            </div>
            <h3><a href="./post.html?slug=${encodeURIComponent(
              post.slug
            )}">${escapeHtml(post.title)}</a></h3>
            <p>${escapeHtml(post.excerpt)}</p>
            <div class="journal-card__foot">
              <span class="author-chip"><span class="author-chip__avatar">${escapeHtml(
                post.author.initials
              )}</span>${escapeHtml(post.author.name)}</span>
              <a class="link-arrow" href="./post.html?slug=${encodeURIComponent(
                post.slug
              )}">Read <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
            </div>
          </div>
        </article>`
      )
      .join("");

    observeReveals();
  }

  function renderRecentlyViewed(container, excludeId, limit = 4) {
    if (!container) return 0;
    const items = getRecentlyViewed(excludeId).slice(0, limit);
    const section = container.closest("[data-recent-section]");
    if (!items.length) {
      if (section) section.hidden = true;
      container.innerHTML = "";
      return 0;
    }
    if (section) section.hidden = false;
    container.innerHTML = items.map(renderProductCard).join("");
    return items.length;
  }

  // ---------------------------------------------------------------------------
  // Toast notifications
  // ---------------------------------------------------------------------------
  function showToast(message, type = "success") {
    const region = document.getElementById("toast-region");
    if (!region) return;

    const icon =
      type === "error"
        ? "fa-circle-exclamation"
        : type === "info"
          ? "fa-circle-info"
          : "fa-circle-check";

    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.setAttribute("role", "status");
    toast.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span>${escapeHtml(
      message
    )}</span>`;
    region.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      toast.addEventListener("animationend", () => toast.remove(), {
        once: true,
      });
      window.setTimeout(() => toast.remove(), 500);
    }, 3600);
  }

  // ---------------------------------------------------------------------------
  // Overlay helpers
  // ---------------------------------------------------------------------------
  let navOpen = false;
  let modalOpen = false;

  function syncBodyLock() {
    const cartOpen = Boolean(
      cartDrawer && cartDrawer.classList.contains("is-open")
    );
    const searchOpen = Boolean(
      searchOverlay && searchOverlay.classList.contains("is-open")
    );
    document.body.classList.toggle(
      "no-scroll",
      navOpen || cartOpen || searchOpen || modalOpen
    );
  }

  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((element) => element.offsetParent !== null && !element.inert);
  }

  function trapFocus(event, container) {
    if (event.key !== "Tab" || !container) return false;
    const focusable = getFocusable(container);
    if (!focusable.length) return false;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return true;
    }
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
      return true;
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // Mobile navigation
  // ---------------------------------------------------------------------------
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  const navBackdrop = document.getElementById("nav-backdrop");

  function setNavState(open) {
    if (!mainNav || !navToggle) return;
    navOpen = open;
    mainNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    const icon = navToggle.querySelector("i");
    if (icon) icon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    if (navBackdrop) navBackdrop.classList.toggle("is-open", open);
    syncBodyLock();
  }

  function closeNav() {
    setNavState(false);
  }

  // ---------------------------------------------------------------------------
  // Cart drawer
  // ---------------------------------------------------------------------------
  const cartDrawer = document.getElementById("cart-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const cartBtn = document.getElementById("cart-btn");
  const cartCloseBtn = document.getElementById("cart-close");
  let lastFocusedElement = null;

  function isCartOpen() {
    return Boolean(cartDrawer && cartDrawer.classList.contains("is-open"));
  }

  function openCart() {
    if (!cartDrawer) return;
    closeSearch();
    closeModal();
    lastFocusedElement = document.activeElement;
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartDrawer.inert = false;
    if (drawerBackdrop) {
      drawerBackdrop.classList.add("is-open");
      drawerBackdrop.setAttribute("aria-hidden", "false");
    }
    syncBodyLock();
    window.setTimeout(() => {
      if (cartCloseBtn) cartCloseBtn.focus();
    }, 80);
  }

  function closeCart() {
    if (!cartDrawer || !isCartOpen()) return;
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartDrawer.inert = true;
    if (drawerBackdrop) {
      drawerBackdrop.classList.remove("is-open");
      drawerBackdrop.setAttribute("aria-hidden", "true");
    }
    syncBodyLock();
    if (
      lastFocusedElement &&
      typeof lastFocusedElement.focus === "function" &&
      document.contains(lastFocusedElement)
    ) {
      lastFocusedElement.focus();
    }
  }

  // ---------------------------------------------------------------------------
  // Search overlay
  // ---------------------------------------------------------------------------
  const searchOverlay = document.getElementById("search-overlay");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const searchCloseBtn = document.getElementById("search-close");
  let lastSearchFocus = null;

  function isSearchOpen() {
    return Boolean(
      searchOverlay && searchOverlay.classList.contains("is-open")
    );
  }

  function searchProducts(query) {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];

    return PRODUCTS.map((product) => {
      const haystack = [
        product.name,
        product.brand,
        product.category,
        product.type,
        product.family,
        product.color && product.color.name,
        ...(product.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      if (!tokens.every((token) => haystack.includes(token))) return null;

      let score = 0;
      const name = product.name.toLowerCase();
      if (name.startsWith(tokens[0])) score += 8;
      if (name.includes(tokens[0])) score += 4;
      if (product.featured) score += 2;
      score += product.rating;
      return { product, score };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.product);
  }

  function searchResultMarkup(product) {
    return `
      <a class="search-result" href="./product.html?id=${encodeURIComponent(
        product.id
      )}">
        <span class="search-result__media"><img src="${product.image}" alt="" width="56" height="56" loading="lazy" /></span>
        <span>
          <span class="search-result__name">${escapeHtml(product.name)}</span>
          <span class="search-result__meta">${escapeHtml(product.brand)} · ${typeLabel(
            product.type
          )}</span>
        </span>
        <span class="search-result__price">${formatPrice(product.price)}</span>
      </a>`;
  }

  function renderSearchResults(query) {
    if (!searchResults) return;
    const clean = query.trim();

    if (!clean) {
      const picks = PRODUCTS.filter((product) => product.featured).slice(0, 4);
      searchResults.innerHTML = `
        <div class="search-results">
          <p class="search-results__label">Trending pieces</p>
          ${picks.map(searchResultMarkup).join("")}
        </div>
        <a class="search-overlay__all" href="./shop.html">Browse the full collection <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`;
      return;
    }

    const matches = searchProducts(clean);
    if (!matches.length) {
      searchResults.innerHTML = `
        <div class="search-empty">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <strong>No matches for “${escapeHtml(clean)}”</strong>
          <span>Try “linen”, “overshirt”, “floral” or browse everything.</span>
          <a class="btn btn--dark btn--sm" href="./shop.html">Shop all products</a>
        </div>`;
      return;
    }

    searchResults.innerHTML = `
      <div class="search-results">
        <p class="search-results__label">${matches.length} result${
          matches.length === 1 ? "" : "s"
        }</p>
        ${matches.slice(0, 6).map(searchResultMarkup).join("")}
      </div>
      <a class="search-overlay__all" href="./shop.html?q=${encodeURIComponent(
        clean
      )}">See all results for “${escapeHtml(clean)}” <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`;
  }

  function openSearch() {
    if (!searchOverlay) return;
    closeCart();
    closeModal();
    closeNav();
    lastSearchFocus = document.activeElement;
    searchOverlay.classList.add("is-open");
    searchOverlay.setAttribute("aria-hidden", "false");
    searchOverlay.inert = false;
    syncBodyLock();
    window.setTimeout(() => {
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }, 70);
  }

  function closeSearch() {
    if (!searchOverlay || !isSearchOpen()) return;
    searchOverlay.classList.remove("is-open");
    searchOverlay.setAttribute("aria-hidden", "true");
    searchOverlay.inert = true;
    syncBodyLock();
    if (
      lastSearchFocus &&
      typeof lastSearchFocus.focus === "function" &&
      document.contains(lastSearchFocus)
    ) {
      lastSearchFocus.focus();
    }
  }

  // ---------------------------------------------------------------------------
  // Generic modal
  // ---------------------------------------------------------------------------
  let activeModal = null;
  let lastModalFocus = null;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    closeSearch();
    closeCart();
    lastModalFocus = document.activeElement;
    activeModal = modal;
    modalOpen = true;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    modal.inert = false;
    syncBodyLock();
    const focusTarget = modal.querySelector(
      "[data-modal-close], button, a[href]"
    );
    window.setTimeout(() => {
      if (focusTarget) focusTarget.focus();
    }, 60);
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.classList.remove("is-open");
    activeModal.setAttribute("aria-hidden", "true");
    activeModal.inert = true;
    activeModal = null;
    modalOpen = false;
    syncBodyLock();
    if (
      lastModalFocus &&
      typeof lastModalFocus.focus === "function" &&
      document.contains(lastModalFocus)
    ) {
      lastModalFocus.focus();
    }
  }

  // ---------------------------------------------------------------------------
  // Scroll reveal, counters, hero slider, countdown
  // ---------------------------------------------------------------------------
  let revealObserver = null;

  function observeReveals() {
    const elements = document.querySelectorAll(
      "[data-reveal]:not(.is-visible)"
    );
    if (!elements.length) return;

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );
    }

    elements.forEach((element) => revealObserver.observe(element));
  }

  function animateCounter(element) {
    const target = Number.parseFloat(element.dataset.countTo);
    if (!Number.isFinite(target)) return;
    const decimals = Number.parseInt(element.dataset.countDecimals, 10) || 0;
    const suffix = element.dataset.countSuffix || "";
    const duration = prefersReducedMotion ? 0 : 1500;
    const start = performance.now();

    const tick = (now) => {
      const progress = duration ? Math.min(1, (now - start) / duration) : 1;
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      element.textContent =
        (decimals
          ? value.toFixed(decimals)
          : Math.round(value).toLocaleString("en-US")) + suffix;
      if (progress < 1) window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          instance.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function initHeroSlider() {
    const root = document.querySelector("[data-hero-slider]");
    if (!root) return;

    const slides = Array.from(root.querySelectorAll("[data-hero-slide]"));
    const dots = Array.from(root.querySelectorAll("[data-hero-dot]"));
    const prev = root.querySelector("[data-hero-prev]");
    const next = root.querySelector("[data-hero-next]");
    if (slides.length < 2) return;

    let index = Math.max(
      0,
      slides.findIndex((slide) => slide.classList.contains("is-active"))
    );
    let timer = null;

    function go(nextIndex) {
      const target = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === target;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        slide.inert = !active;
      });
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === target;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
      index = target;
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (prefersReducedMotion) return;
      timer = window.setInterval(() => go(index + 1), 7000);
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        go(Number.parseInt(dot.dataset.heroDot, 10) || 0);
        start();
      });
    });
    if (prev)
      prev.addEventListener("click", () => {
        go(index - 1);
        start();
      });
    if (next)
      next.addEventListener("click", () => {
        go(index + 1);
        start();
      });

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", (event) => {
      if (!root.contains(event.relatedTarget)) start();
    });

    go(index);
    start();
  }

  function initAnnouncements() {
    document.querySelectorAll("[data-announcement]").forEach((bar) => {
      const items = Array.from(
        bar.querySelectorAll("[data-announcement-item]")
      );
      if (items.length < 2) return;
      let index = 0;
      let timer = null;

      const show = (nextIndex) => {
        items.forEach((item, itemIndex) => {
          item.classList.toggle("is-active", itemIndex === nextIndex);
        });
        index = nextIndex;
      };

      const start = () => {
        if (prefersReducedMotion) return;
        window.clearInterval(timer);
        timer = window.setInterval(
          () => show((index + 1) % items.length),
          4800
        );
      };

      bar.addEventListener("mouseenter", () => window.clearInterval(timer));
      bar.addEventListener("mouseleave", start);
      start();
    });
  }

  function initCountdowns() {
    document.querySelectorAll("[data-countdown]").forEach((countdown) => {
      let deadline = new Date(countdown.dataset.countdown).getTime();
      if (!Number.isFinite(deadline)) return;

      // Keep the promo countdown alive if the fixed date has already passed.
      if (deadline <= Date.now()) {
        const week = 604800000;
        deadline +=
          Math.ceil((Date.now() - deadline + 86400000) / week) * week;
      }

      const daysEl = countdown.querySelector("[data-countdown-days]");
      const hoursEl = countdown.querySelector("[data-countdown-hours]");
      const minutesEl = countdown.querySelector("[data-countdown-minutes]");
      const secondsEl = countdown.querySelector("[data-countdown-seconds]");

      const pad = (value) => String(Math.max(0, value)).padStart(2, "0");

      const update = () => {
        const distance = Math.max(0, deadline - Date.now());
        const days = Math.floor(distance / 86400000);
        const hours = Math.floor((distance % 86400000) / 3600000);
        const minutes = Math.floor((distance % 3600000) / 60000);
        const seconds = Math.floor((distance % 60000) / 1000);

        if (daysEl) daysEl.textContent = pad(days);
        if (hoursEl) hoursEl.textContent = pad(hours);
        if (minutesEl) minutesEl.textContent = pad(minutes);
        if (secondsEl) secondsEl.textContent = pad(seconds);
      };

      update();
      window.setInterval(update, 1000);
    });
  }

  // ---------------------------------------------------------------------------
  // Newsletter forms
  // ---------------------------------------------------------------------------
  function initNewsletterForms() {
    document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
      const input = form.querySelector('input[type="email"]');
      const status = form.parentElement.querySelector(".form-status");
      if (!input || !status) return;

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const value = input.value.trim();
        const valid = EMAIL_PATTERN.test(value);

        input.setAttribute("aria-invalid", valid ? "false" : "true");
        status.classList.remove(
          "form-status--success",
          "form-status--error"
        );
        status.classList.add(
          "is-visible",
          valid ? "form-status--success" : "form-status--error"
        );

        if (valid) {
          status.innerHTML =
            '<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>You&rsquo;re in! Check your inbox for your 10% welcome code.</span>';
          form.reset();
        } else {
          status.innerHTML =
            '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>Please enter a valid email address.</span>';
        }
      });

      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          input.setAttribute("aria-invalid", "false");
          status.classList.remove("is-visible", "form-status--error");
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Copy-to-clipboard
  // ---------------------------------------------------------------------------
  function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } catch (error) {
      // Ignore — the toast fallback still informs the user.
    }
    textarea.remove();
  }

  // ---------------------------------------------------------------------------
  // Global event wiring
  // ---------------------------------------------------------------------------
  function initEvents() {
    if (cartBtn) cartBtn.addEventListener("click", openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeCart);
    if (navToggle) {
      navToggle.addEventListener("click", () => {
        setNavState(!navOpen);
      });
    }
    if (navBackdrop) navBackdrop.addEventListener("click", closeNav);
    if (mainNav) {
      mainNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeNav();
      });
    }

    // Search triggers
    document.querySelectorAll("[data-search-open]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        openSearch();
      });
    });
    if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearch);
    if (searchOverlay) {
      searchOverlay.addEventListener("click", (event) => {
        if (event.target === searchOverlay) closeSearch();
      });
    }
    if (searchInput) {
      searchInput.addEventListener("input", () =>
        renderSearchResults(searchInput.value)
      );
      searchInput.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        const query = searchInput.value.trim();
        if (query) {
          window.location.href = `./shop.html?q=${encodeURIComponent(query)}`;
        } else {
          const first = searchResults && searchResults.querySelector("a[href]");
          if (first) first.click();
        }
      });
    }
    document.querySelectorAll("[data-search-term]").forEach((button) => {
      button.addEventListener("click", () => {
        if (!searchInput) return;
        searchInput.value = button.dataset.searchTerm || "";
        renderSearchResults(searchInput.value);
        searchInput.focus();
      });
    });

    // Modal triggers
    document.querySelectorAll("[data-modal-open]").forEach((button) => {
      button.addEventListener("click", () =>
        openModal(button.dataset.modalOpen)
      );
    });
    document.querySelectorAll("[data-modal-close]").forEach((button) => {
      button.addEventListener("click", closeModal);
    });
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
      });
    });

    // Delegated clicks
    document.addEventListener("click", (event) => {
      const searchLink = event.target.closest(
        "[data-search-open], .search-overlay a"
      );
      if (searchLink && searchLink.closest(".search-overlay")) {
        closeSearch();
      }

      const wishButton = event.target.closest("[data-wishlist-toggle]");
      if (wishButton) {
        event.preventDefault();
        const id = wishButton.getAttribute("data-wishlist-toggle");
        const product = productById.get(id);
        if (!product) return;
        const added = toggleWishlist(id);
        showToast(
          added
            ? `${product.name} saved to your wishlist`
            : `${product.name} removed from your wishlist`,
          added ? "success" : "info"
        );
        return;
      }

      const addButton = event.target.closest("[data-add-to-cart]");
      if (addButton) {
        const product = productById.get(addButton.dataset.addToCart);
        if (!product) return;
        const size = defaultSize(product);
        const result = addToCart(product.id, 1, {
          size,
          color: productColor(product),
        });
        if (!result) return;
        showToast(
          `${product.name} · ${size || "One size"} added to your bag`
        );

        if (!addButton.classList.contains("is-added")) {
          const icon = addButton.querySelector("i");
          addButton.classList.add("is-added");
          if (icon) icon.className = "fa-solid fa-check";
          window.setTimeout(() => {
            addButton.classList.remove("is-added");
            if (icon) icon.className = "fa-solid fa-plus";
          }, 1200);
        }
        return;
      }

      const incButton = event.target.closest("[data-cart-inc]");
      if (incButton) {
        changeQty(incButton.getAttribute("data-cart-inc"), 1);
        return;
      }

      const decButton = event.target.closest("[data-cart-dec]");
      if (decButton) {
        changeQty(decButton.getAttribute("data-cart-dec"), -1);
        return;
      }

      const removeButton = event.target.closest("[data-cart-remove]");
      if (removeButton) {
        removeFromCart(removeButton.getAttribute("data-cart-remove"));
        showToast("Item removed from your bag", "info");
        return;
      }

      const closeLink = event.target.closest("[data-close-cart]");
      if (closeLink) {
        closeCart();
        return;
      }

      const copyButton = event.target.closest("[data-copy]");
      if (copyButton) {
        const code = copyButton.dataset.copy;
        writeClipboard(code).then(() => {
          showToast(`Code ${code} copied to clipboard`);
        });
      }
    });

    // Checkout (demo storefront)
    const checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        const { count } = getCartTotals(readCart());
        if (!count) return;
        showToast(
          `Demo storefront — checkout for ${count} item${
            count === 1 ? "" : "s"
          } is not connected yet.`,
          "info"
        );
      });
    }

    // Keyboard shortcuts
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (activeModal) {
          closeModal();
          return;
        }
        if (isSearchOpen()) {
          closeSearch();
          return;
        }
        if (isCartOpen()) {
          closeCart();
          return;
        }
        closeNav();
        return;
      }

      if (
        (event.key === "/" || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k")) &&
        !isTypingTarget(event.target) &&
        !event.metaKey &&
        !event.ctrlKey
      ) {
        event.preventDefault();
        openSearch();
        return;
      }

      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        openSearch();
        return;
      }

      if (event.key !== "Tab") return;
      if (activeModal) trapFocus(event, activeModal);
      else if (isSearchOpen()) trapFocus(event, searchOverlay);
      else if (isCartOpen()) trapFocus(event, cartDrawer);
    });

    // Close mobile menu when resizing up to desktop
    const desktopQuery = window.matchMedia("(min-width: 992px)");
    const handleDesktopChange = (mediaQuery) => {
      if (mediaQuery.matches) closeNav();
    };
    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktopChange);
    }

    // Cross-tab sync
    window.addEventListener("storage", (event) => {
      if (event.key === CART_KEY) updateCartUI();
      if (event.key === WISHLIST_KEY) {
        updateWishlistUI();
        window.dispatchEvent(
          new CustomEvent("nova:wishlist-change", {
            detail: { external: true },
          })
        );
      }
    });
  }

  function initScrollHandlers() {
    const header = document.getElementById("site-header");
    const backToTop = document.getElementById("back-to-top");
    const progress = document.getElementById("scroll-progress");
    let ticking = false;

    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 560);

      if (progress) {
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }

      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });
    }

    update();
  }

  function init() {
    renderCollections();
    updateCartUI();
    updateWishlistUI();
    renderSearchResults("");
    renderHomeJournal();
    observeReveals();
    initNewsletterForms();
    initEvents();
    initScrollHandlers();
    initCounters();
    initHeroSlider();
    initAnnouncements();
    initCountdowns();

    if (cartDrawer) cartDrawer.inert = true;
    if (searchOverlay) searchOverlay.inert = true;
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.inert = true;
    });

    document.querySelectorAll("[data-year]").forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  // Public API (used by page-specific scripts)
  window.NovaStore = {
    products: PRODUCTS,
    productById,
    formatPrice,
    formatNumber,
    escapeHtml,
    typeLabel,
    starsMarkup,
    renderProductCard,
    renderRecentlyViewed,
    observeReveals,
    showToast,
    addToCart,
    openCart,
    closeCart,
    openSearch,
    closeSearch,
    openModal,
    closeModal,
    getWishlist: readWishlist,
    isWishlisted,
    toggleWishlist,
    clearWishlist,
    updateWishlistUI,
    addToRecentlyViewed,
    getRecentlyViewed,
    defaultSize,
    productColor,
    colorHexFor,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
