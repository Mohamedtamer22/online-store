/**
 * NOVA Store — product detail page
 * Renders a catalogue item from ?id=, handles size, quantity and related items.
 */
(function () {
  "use strict";

  const api = window.NovaStore;
  const detail = document.getElementById("product-detail");
  if (!detail || !api) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "riviera-shirt";
  const product = api.productById.get(id);

  if (!product) {
    detail.hidden = true;
    const missing = document.getElementById("product-missing");
    if (missing) missing.hidden = false;
    const relatedSection = document.getElementById("related-section");
    if (relatedSection) relatedSection.hidden = true;
    const reviews = document.getElementById("reviews");
    if (reviews) reviews.hidden = true;
    const recentSection = document.querySelector("[data-recent-section]");
    if (recentSection) recentSection.hidden = true;
    document.title = "Product not found | NOVA Store";
    return;
  }

  const categoryLabel =
    product.category === "gifts"
      ? "Gift cards"
      : product.category === "women"
        ? "Women"
        : "Men";

  document.title = `${product.name} | NOVA Store`;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.setAttribute("content", product.description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", `${product.name} | NOVA Store`);
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute("content", product.description);

  // Breadcrumb
  const breadcrumbName = document.getElementById("product-breadcrumb-name");
  if (breadcrumbName) breadcrumbName.textContent = product.name;
  const breadcrumbCategory = document.getElementById("product-breadcrumb-category");
  if (breadcrumbCategory) {
    breadcrumbCategory.textContent = categoryLabel;
    breadcrumbCategory.href = `./shop.html?category=${product.category}`;
  }

  // Media & badges
  const image = document.getElementById("product-image");
  if (image) {
    image.src = product.image;
    image.alt = product.name;
  }

  const badge = document.getElementById("product-badge");
  if (badge) {
    if (product.oldPrice) {
      badge.textContent = `-${Math.round(
        (1 - product.price / product.oldPrice) * 100
      )}%`;
      badge.className = "badge badge--sale";
    } else if (product.isNew) {
      badge.textContent = "New";
      badge.className = "badge badge--new";
    } else if (product.badge) {
      badge.textContent = product.badge;
      badge.className = "badge badge--best";
    } else {
      badge.hidden = true;
    }
  }

  const thumbs = document.getElementById("product-thumbs");
  if (thumbs) {
    const swatches =
      Array.isArray(product.swatches) && product.swatches.length
        ? product.swatches
        : [{ id: product.id, name: product.color.name, hex: product.color.hex }];
    thumbs.innerHTML = swatches
      .map((swatch) => {
        const swatchProduct = api.productById.get(swatch.id) || product;
        return `<a class="product-gallery__thumb${
          swatch.id === product.id ? " is-active" : ""
        }" href="./product.html?id=${encodeURIComponent(swatch.id)}" aria-label="View ${api.escapeHtml(
          swatch.name
        )} colourway" style="--swatch:${swatch.hex}">
          <img src="${swatchProduct.image}" alt="" width="74" height="74" loading="lazy" />
        </a>`;
      })
      .join("");
  }

  // Core info
  const setText = (targetId, value) => {
    const element = document.getElementById(targetId);
    if (element) element.textContent = value;
  };
  setText("product-brand", product.brand);
  setText("product-name", product.name);
  setText("product-price", api.formatPrice(product.price));
  setText("product-color-name", product.color ? product.color.name : "Natural");
  setText("product-desc", product.description);

  const oldPrice = document.getElementById("product-old");
  if (oldPrice) {
    oldPrice.hidden = !product.oldPrice;
    if (product.oldPrice) oldPrice.textContent = api.formatPrice(product.oldPrice);
  }
  const save = document.getElementById("product-save");
  if (save) {
    save.hidden = !product.oldPrice;
    if (product.oldPrice) {
      save.textContent = `Save ${api.formatPrice(product.oldPrice - product.price)}`;
    }
  }

  const rating = document.getElementById("product-rating");
  if (rating) {
    rating.innerHTML = `<span class="stars" aria-hidden="true">${api.starsMarkup(
      product.rating
    )}</span><span>${product.rating.toFixed(1)} · <a href="#reviews">${
      product.reviews
    } reviews</a></span>`;
  }

  // Colourways
  const swatchesEl = document.getElementById("product-swatches");
  if (swatchesEl) {
    const swatches =
      Array.isArray(product.swatches) && product.swatches.length
        ? product.swatches
        : [{ id: product.id, name: product.color.name, hex: product.color.hex }];
    swatchesEl.innerHTML = swatches
      .map(
        (swatch) =>
          `<a class="product-swatch${swatch.id === product.id ? " is-active" : ""}" href="./product.html?id=${encodeURIComponent(
            swatch.id
          )}" aria-label="${api.escapeHtml(swatch.name)} colourway" title="${api.escapeHtml(
            swatch.name
          )}"><span class="product-swatch__dot" style="--swatch:${swatch.hex}"></span><span>${api.escapeHtml(
            swatch.name
          )}</span></a>`
      )
      .join("");
  }

  // Sizes & quantity
  const sizesEl = document.getElementById("product-sizes");
  let selectedSize = api.defaultSize(product);
  let quantity = 1;

  function paintSizes() {
    if (!sizesEl) return;
    sizesEl.innerHTML = product.sizes
      .map(
        (size) =>
          `<button type="button" class="size-chip${
            size === selectedSize ? " is-active" : ""
          }" data-size="${api.escapeHtml(size)}" aria-pressed="${
            size === selectedSize
          }">${api.escapeHtml(size)}</button>`
      )
      .join("");
  }

  paintSizes();

  if (sizesEl) {
    sizesEl.addEventListener("click", (event) => {
      const button = event.target.closest("[data-size]");
      if (!button) return;
      selectedSize = button.dataset.size;
      paintSizes();
    });
  }

  const qtyValue = document.getElementById("qty-value");
  function paintQuantity() {
    if (qtyValue) qtyValue.textContent = String(quantity);
  }
  paintQuantity();

  const qtyDec = document.getElementById("qty-dec");
  const qtyInc = document.getElementById("qty-inc");
  if (qtyDec) {
    qtyDec.addEventListener("click", () => {
      quantity = Math.max(1, quantity - 1);
      paintQuantity();
    });
  }
  if (qtyInc) {
    qtyInc.addEventListener("click", () => {
      quantity = Math.min(10, quantity + 1);
      paintQuantity();
    });
  }

  const stock = document.getElementById("product-stock");
  if (stock) {
    stock.innerHTML =
      product.stock <= 10
        ? `<i class="fa-solid fa-fire" aria-hidden="true"></i> Only <strong>${product.stock}</strong> left — selling fast`
        : `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> In stock, ready to ship`;
  }

  // Add to bag
  const addButton = document.getElementById("product-add");
  if (addButton) {
    addButton.addEventListener("click", () => {
      const result = api.addToCart(product.id, quantity, {
        size: selectedSize,
        color: product.color.name,
      });
      if (!result) return;
      api.showToast(
        `${product.name} · ${selectedSize} · ${quantity} added to your bag`
      );
      const original = addButton.innerHTML;
      addButton.innerHTML =
        '<i class="fa-solid fa-check" aria-hidden="true"></i> Added to bag';
      window.setTimeout(() => {
        addButton.innerHTML = original;
      }, 1500);
    });
  }

  // Wishlist button
  const wishButton = document.getElementById("product-wish");
  if (wishButton) {
    wishButton.setAttribute("data-wishlist-toggle", product.id);
    const wished = api.isWishlisted(product.id);
    wishButton.setAttribute("aria-pressed", String(wished));
    wishButton.setAttribute(
      "aria-label",
      `${wished ? "Remove" : "Save"} ${product.name} ${
        wished ? "from" : "to"
      } wishlist`
    );
    wishButton.innerHTML = `<i class="${
      wished ? "fa-solid" : "fa-regular"
    } fa-heart" aria-hidden="true"></i><span>${
      wished ? "Saved" : "Save"
    }</span>`;
    window.addEventListener("nova:wishlist-change", () => {
      const active = api.isWishlisted(product.id);
      const icon = wishButton.querySelector("i");
      const label = wishButton.querySelector("span");
      wishButton.setAttribute("aria-pressed", String(active));
      if (icon) icon.className = `${active ? "fa-solid" : "fa-regular"} fa-heart`;
      if (label) label.textContent = active ? "Saved" : "Save";
    });
  }

  // Details
  const details = document.getElementById("product-details");
  if (details) {
    details.innerHTML = `<ul class="product-details-list">${product.details
      .map((item) => `<li>${api.escapeHtml(item)}</li>`)
      .join("")}</ul>
      <p class="product-tags">${(product.tags || [])
        .slice(0, 5)
        .map((tag) => `<span>${api.escapeHtml(tag)}</span>`)
        .join("")}</p>`;
  }

  const care = document.getElementById("product-care");
  if (care) {
    care.innerHTML = `<dl class="product-specs">
      <div><dt>Fabric</dt><dd>${api.escapeHtml(product.fabric)}</dd></div>
      <div><dt>Fit</dt><dd>${api.escapeHtml(product.fit)}</dd></div>
      <div><dt>Care</dt><dd>${api.escapeHtml(product.care)}</dd></div>
    </dl>`;
  }

  // Review summary
  const reviewScore = document.getElementById("review-score");
  if (reviewScore) reviewScore.textContent = product.rating.toFixed(1);
  const reviewCount = document.getElementById("review-count");
  if (reviewCount) reviewCount.textContent = String(product.reviews);
  const reviewStars = document.getElementById("review-stars");
  if (reviewStars) reviewStars.innerHTML = api.starsMarkup(product.rating);

  // Related products
  const relatedGrid = document.getElementById("related-grid");
  if (relatedGrid) {
    const related = [];
    const push = (item) => {
      if (!item || item.id === product.id) return;
      if (related.some((entry) => entry.id === item.id)) return;
      related.push(item);
    };

    api.products
      .filter((item) => item.family === product.family)
      .forEach(push);
    api.products
      .filter((item) => item.type === product.type && item.category === product.category)
      .forEach(push);
    api.products.filter((item) => item.category === product.category).forEach(push);
    relatedGrid.innerHTML = related.slice(0, 4).map(api.renderProductCard).join("");
  }

  // Recently viewed
  api.addToRecentlyViewed(product.id);
  const recentGrid = document.getElementById("recently-viewed-grid");
  if (recentGrid) api.renderRecentlyViewed(recentGrid, product.id, 4);
})();
