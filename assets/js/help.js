/**
 * NOVA Store — help centre
 * FAQ live search, category filters and demo order tracker.
 */
(function () {
  "use strict";

  const api = window.NovaStore;
  const items = Array.from(document.querySelectorAll("[data-help-faq]"));
  if (!items.length) return;

  const searchInput = document.getElementById("help-search");
  const categoryButtons = Array.from(
    document.querySelectorAll("[data-help-category]")
  );
  const emptyEl = document.getElementById("help-empty");
  const countEl = document.getElementById("help-count");
  const clearBtn = document.getElementById("help-clear");

  const state = { query: "", category: "all" };

  function matchesText(item, query) {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    const haystack = `${item.dataset.search || ""} ${item.textContent}`
      .toLowerCase()
      .replace(/\s+/g, " ");
    return tokens.every((token) => haystack.includes(token));
  }

  function render() {
    let visible = 0;

    items.forEach((item) => {
      const categoryMatch =
        state.category === "all" ||
        item.dataset.helpFaq === state.category;
      const textMatch = matchesText(item, state.query);
      const show = categoryMatch && textMatch;
      item.hidden = !show;
      if (show) visible += 1;
    });

    if (emptyEl) emptyEl.hidden = visible > 0;
    if (countEl) {
      countEl.textContent =
        visible === items.length
          ? `All ${items.length} answers`
          : `${visible} answer${visible === 1 ? "" : "s"} found`;
    }

    categoryButtons.forEach((button) => {
      const active = (button.dataset.helpCategory || "all") === state.category;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      render();
    });
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.helpCategory || "all";
      render();
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.query = "";
      state.category = "all";
      if (searchInput) searchInput.value = "";
      render();
      if (searchInput) searchInput.focus();
    });
  }

  render();

  // Demo order tracker ---------------------------------------------------------
  const trackForm = document.getElementById("track-form");
  if (trackForm) {
    const status = document.getElementById("track-status");
    trackForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const order = (trackForm.elements.namedItem("order") || {}).value || "";
      const email = (trackForm.elements.namedItem("email") || {}).value || "";

      if (order.trim().length < 4) {
        if (status) {
          status.className = "form-status is-visible form-status--error";
          status.innerHTML =
            '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>Please enter your order number (e.g. NV-10482).</span>';
        }
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        if (status) {
          status.className = "form-status is-visible form-status--error";
          status.innerHTML =
            '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>Please enter the email used at checkout.</span>';
        }
        return;
      }

      if (status) {
        status.className = "form-status is-visible form-status--success";
        status.innerHTML =
          '<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Demo tracker: order <strong>' +
          api.escapeHtml(order.trim().toUpperCase()) +
          "</strong> is packed and waiting for courier pickup. Live tracking arrives by email once connected.</span>";
      }
      if (api) {
        api.showToast("Tracking details sent — check your inbox", "info");
      }
      trackForm.reset();
    });
  }
})();
