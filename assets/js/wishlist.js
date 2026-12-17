/**
 * NOVA Store — wishlist page
 */
(function () {
  "use strict";

  const grid = document.getElementById("wishlist-grid");
  if (!grid) return;

  const api = window.NovaStore;
  if (!api) return;

  const empty = document.getElementById("wishlist-empty");
  const toolbar = document.getElementById("wishlist-toolbar");
  const countText = document.getElementById("wishlist-count-text");
  const clearBtn = document.getElementById("wishlist-clear");
  const recommendedGrid = document.getElementById("wishlist-recommended");

  function render() {
    const ids = api.getWishlist();
    const items = ids
      .map((id) => api.productById.get(id))
      .filter(Boolean);

    grid.innerHTML = items.map(api.renderProductCard).join("");
    grid.hidden = items.length === 0;
    if (empty) empty.hidden = items.length > 0;
    if (toolbar) toolbar.hidden = items.length === 0;

    if (countText) {
      countText.textContent =
        items.length === 0
          ? "Nothing saved yet"
          : `${items.length} saved piece${items.length === 1 ? "" : "s"}`;
    }

    if (recommendedGrid) {
      const savedIds = new Set(ids);
      const picks = api.products
        .filter((product) => !savedIds.has(product.id) && product.featured)
        .slice(0, 4);
      recommendedGrid.innerHTML = picks.map(api.renderProductCard).join("");
    }
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (!api.getWishlist().length) return;
      if (!window.confirm("Remove every saved piece from your wishlist?")) return;
      api.clearWishlist();
      api.showToast("Wishlist cleared", "info");
    });
  }

  window.addEventListener("nova:wishlist-change", render);
  render();
})();
