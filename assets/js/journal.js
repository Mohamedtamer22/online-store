/**
 * NOVA Store — journal listing
 */
(function () {
  "use strict";

  const grid = document.getElementById("journal-grid");
  if (!grid) return;

  const posts = Array.isArray(window.JOURNAL_POSTS) ? window.JOURNAL_POSTS : [];
  const api = window.NovaStore;
  if (!posts.length) return;

  const featuredWrap = document.getElementById("journal-featured");
  const featuredSection = document.getElementById("journal-featured-section");
  const countEl = document.getElementById("journal-count");
  const emptyEl = document.getElementById("journal-empty");
  const filterButtons = Array.from(
    document.querySelectorAll("[data-journal-filter]")
  );

  let activeCategory = "all";

  const formatDate = (value) =>
    new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  function cardMarkup(post) {
    return `<article class="journal-card">
      <a class="journal-card__media" href="./post.html?slug=${encodeURIComponent(
        post.slug
      )}" aria-label="Read ${api.escapeHtml(post.title)}">
        <img src="${post.image}" alt="${api.escapeHtml(
          post.imageAlt
        )}" width="920" height="620" loading="lazy" />
        <span class="journal-card__category">${api.escapeHtml(
          post.category
        )}</span>
      </a>
      <div class="journal-card__body">
        <div class="journal-card__meta">
          <span>${formatDate(post.date)}</span>
          <span>${post.readTime} min read</span>
        </div>
        <h3><a href="./post.html?slug=${encodeURIComponent(post.slug)}">${api.escapeHtml(
          post.title
        )}</a></h3>
        <p>${api.escapeHtml(post.excerpt)}</p>
        <div class="journal-card__foot">
          <span class="author-chip"><span class="author-chip__avatar">${api.escapeHtml(
            post.author.initials
          )}</span>${api.escapeHtml(post.author.name)}</span>
          <a class="link-arrow" href="./post.html?slug=${encodeURIComponent(
            post.slug
          )}">Read <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </article>`;
  }

  function featuredMarkup(post) {
    return `<article class="journal-featured">
      <a class="journal-featured__media" href="./post.html?slug=${encodeURIComponent(
        post.slug
      )}" aria-label="Read ${api.escapeHtml(post.title)}">
        <img src="${post.image}" alt="${api.escapeHtml(
          post.imageAlt
        )}" width="920" height="620" loading="lazy" />
      </a>
      <div class="journal-featured__body">
        <span class="eyebrow">Featured story · ${api.escapeHtml(post.category)}</span>
        <h2><a href="./post.html?slug=${encodeURIComponent(post.slug)}">${api.escapeHtml(
          post.title
        )}</a></h2>
        <p>${api.escapeHtml(post.excerpt)}</p>
        <div class="journal-featured__meta">
          <span class="author-chip"><span class="author-chip__avatar">${api.escapeHtml(
            post.author.initials
          )}</span>${api.escapeHtml(post.author.name)}</span>
          <span>${formatDate(post.date)}</span>
          <span>${post.readTime} min read</span>
        </div>
        <a class="btn btn--dark" href="./post.html?slug=${encodeURIComponent(
          post.slug
        )}">Read the story <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </div>
    </article>`;
  }

  function render() {
    const filtered =
      activeCategory === "all"
        ? posts
        : posts.filter((post) => post.category === activeCategory);
    const featured = posts.find((post) => post.featured) || posts[0];
    const showFeatured =
      featured &&
      (activeCategory === "all" || featured.category === activeCategory);

    if (featuredSection) featuredSection.hidden = !showFeatured;
    if (featuredWrap && showFeatured) featuredWrap.innerHTML = featuredMarkup(featured);

    const gridPosts =
      activeCategory === "all" && showFeatured
        ? filtered.filter((post) => post.slug !== featured.slug)
        : filtered;

    grid.innerHTML = gridPosts.map(cardMarkup).join("");
    grid.hidden = gridPosts.length === 0;
    if (emptyEl) emptyEl.hidden = gridPosts.length > 0;
    if (countEl) {
      countEl.innerHTML = `Showing <strong>${filtered.length}</strong> stor${
        filtered.length === 1 ? "y" : "ies"
      }${activeCategory === "all" ? "" : ` in ${api.escapeHtml(activeCategory)}`}`;
    }

    filterButtons.forEach((button) => {
      const active = button.dataset.journalFilter === activeCategory;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.journalFilter || "all";
      render();
    });
  });

  render();
})();
