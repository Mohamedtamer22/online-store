/**
 * NOVA Store — shop page
 * Search, collection & category filters, sorting, load more and URL state.
 */
(function () {
  "use strict";

  const grid = document.getElementById("shop-grid");
  if (!grid) return;

  const api = window.NovaStore;
  if (!api) return;

  const products = api.products;
  const searchInput = document.getElementById("shop-search");
  const sortSelect = document.getElementById("shop-sort");
  const countEl = document.getElementById("shop-count");
  const emptyEl = document.getElementById("shop-empty");
  const clearBtn = document.getElementById("shop-clear");
  const loadWrap = document.getElementById("shop-load-wrap");
  const loadBtn = document.getElementById("shop-load-more");
  const loadLabel = document.getElementById("shop-load-label");
  const filterChips = Array.from(document.querySelectorAll("[data-filter]"));
  const typeChips = Array.from(
    document.querySelectorAll("[data-type-filter]")
  );
  const PAGE_SIZE = 12;

  const state = {
    filter: "all",
    type: "all",
    query: "",
    sort: "featured",
    limit: PAGE_SIZE,
  };

  const matchers = {
    all: () => true,
    men: (product) => product.category === "men",
    women: (product) => product.category === "women",
    gifts: (product) => product.category === "gifts",
    new: (product) => product.isNew,
    sale: (product) => Boolean(product.oldPrice),
  };

  const typeMatchers = {
    all: () => true,
    tops: (product) => product.type === "tops",
    overshirts: (product) => product.type === "overshirts",
    bottoms: (product) => product.type === "bottoms",
    gifts: (product) => product.type === "gifts",
  };

  const sorters = {
    featured: (a, b) =>
      Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
      b.rating - a.rating ||
      b.reviews - a.reviews,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    newest: (a, b) => b.added.localeCompare(a.added),
    name: (a, b) => a.name.localeCompare(b.name),
  };

  function matchesQuery(product, query) {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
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
    return tokens.every((token) => haystack.includes(token));
  }

  function getFiltered(includePaging) {
    const matcher = matchers[state.filter] || matchers.all;
    const typeMatcher = typeMatchers[state.type] || typeMatchers.all;
    const sorter = sorters[state.sort] || sorters.featured;
    const visible = products
      .filter(
        (product) =>
          matcher(product) &&
          typeMatcher(product) &&
          matchesQuery(product, state.query)
      )
      .sort(sorter);

    return includePaging ? visible.slice(0, state.limit) : visible;
  }

  function updateChips() {
    const poolForFilters = products.filter(
      (product) =>
        (typeMatchers[state.type] || typeMatchers.all)(product) &&
        matchesQuery(product, state.query)
    );
    const poolForTypes = products.filter(
      (product) =>
        (matchers[state.filter] || matchers.all)(product) &&
        matchesQuery(product, state.query)
    );

    filterChips.forEach((chip) => {
      const key = chip.dataset.filter;
      const matcher = matchers[key] || matchers.all;
      const countEl = chip.querySelector("[data-count]");
      const active = key === state.filter;

      if (countEl) countEl.textContent = String(poolForFilters.filter(matcher).length);
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });

    typeChips.forEach((chip) => {
      const key = chip.dataset.typeFilter;
      const matcher = typeMatchers[key] || typeMatchers.all;
      const countEl = chip.querySelector("[data-count]");
      const active = key === state.type;

      if (countEl) countEl.textContent = String(poolForTypes.filter(matcher).length);
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  function syncUrl() {
    const url = new URL(window.location.href);
    ["filter", "category", "type", "q", "sort"].forEach((key) =>
      url.searchParams.delete(key)
    );

    if (state.filter === "men" || state.filter === "women" || state.filter === "gifts") {
      url.searchParams.set("category", state.filter);
    } else if (state.filter !== "all") {
      url.searchParams.set("filter", state.filter);
    }

    if (state.type !== "all") url.searchParams.set("type", state.type);
    if (state.query.trim()) url.searchParams.set("q", state.query.trim());
    if (state.sort !== "featured") url.searchParams.set("sort", state.sort);

    window.history.replaceState({}, "", url);
  }

  function render() {
    updateChips();

    const allMatching = getFiltered(false);
    const visible = allMatching.slice(0, state.limit);

    grid.innerHTML = visible.map(api.renderProductCard).join("");
    grid.hidden = visible.length === 0;
    if (emptyEl) emptyEl.hidden = visible.length > 0;

    if (countEl) {
      countEl.innerHTML =
        allMatching.length === 0
          ? "No products match your selection."
          : `Showing <strong>${visible.length}</strong> of <strong>${allMatching.length}</strong> product${
              allMatching.length === 1 ? "" : "s"
            }`;
    }

    if (loadWrap && loadBtn) {
      const remaining = allMatching.length - visible.length;
      loadWrap.hidden = remaining <= 0;
      if (loadLabel) {
        loadLabel.textContent = `Load ${Math.min(PAGE_SIZE, remaining)} more`;
      }
    }

    syncUrl();
  }

  // Initial state from URL
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category");
  const initialFilter = params.get("filter");
  const initialType = params.get("type");
  const initialQuery = params.get("q");
  const initialSort = params.get("sort");

  if (initialCategory && matchers[initialCategory]) {
    state.filter = initialCategory;
  } else if (initialFilter && matchers[initialFilter]) {
    state.filter = initialFilter;
  }

  if (initialType && typeMatchers[initialType]) state.type = initialType;
  if (initialQuery) {
    state.query = initialQuery;
    if (searchInput) searchInput.value = initialQuery;
  }
  if (initialSort && sorters[initialSort]) state.sort = initialSort;

  // Events
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter || "all";
      state.limit = PAGE_SIZE;
      render();
    });
  });

  typeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.type = chip.dataset.typeFilter || "all";
      state.limit = PAGE_SIZE;
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      state.limit = PAGE_SIZE;
      render();
    });
  }

  if (sortSelect) {
    sortSelect.value = state.sort;
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      state.limit = PAGE_SIZE;
      render();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.filter = "all";
      state.type = "all";
      state.query = "";
      state.sort = "featured";
      state.limit = PAGE_SIZE;
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "featured";
      render();
      if (searchInput) searchInput.focus();
    });
  }

  if (loadBtn) {
    loadBtn.addEventListener("click", () => {
      state.limit += PAGE_SIZE;
      render();
    });
  }

  render();

  // Recently viewed
  const recentGrid = document.getElementById("recently-viewed-grid");
  if (recentGrid) {
    api.renderRecentlyViewed(recentGrid, null, 4);
    window.addEventListener("nova:wishlist-change", () => {
      api.renderRecentlyViewed(recentGrid, null, 4);
    });
  }
})();
