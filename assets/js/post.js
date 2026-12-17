/**
 * NOVA Store — journal article page
 */
(function () {
  "use strict";

  const content = document.getElementById("post-content");
  if (!content) return;

  const posts = Array.isArray(window.JOURNAL_POSTS) ? window.JOURNAL_POSTS : [];
  const api = window.NovaStore;
  if (!api) return;

  const slug = new URLSearchParams(window.location.search).get("slug");
  const post = posts.find((entry) => entry.slug === slug) || posts[0];

  if (!post) {
    const missing = document.getElementById("post-missing");
    if (missing) missing.hidden = false;
    const article = document.getElementById("post-article");
    if (article) article.hidden = true;
    return;
  }

  const formatDate = (value) =>
    new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  document.title = `${post.title} | NOVA Journal`;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.setAttribute("content", post.excerpt);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", post.title);
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute("content", post.excerpt);

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setText("post-title", post.title);
  setText("post-excerpt", post.excerpt);
  setText("post-category", post.category);
  setText("post-author", post.author.name);
  setText("post-date", formatDate(post.date));
  setText("post-read", `${post.readTime} min read`);

  const image = document.getElementById("post-image");
  if (image) {
    image.src = post.image;
    image.alt = post.imageAlt;
  }

  const categoryLink = document.getElementById("post-category");
  if (categoryLink) categoryLink.href = "./journal.html";

  const authorCard = document.getElementById("post-author-card");
  if (authorCard) {
    authorCard.innerHTML = `<span class="author-chip__avatar author-chip__avatar--lg">${api.escapeHtml(
      post.author.initials
    )}</span><div><strong>${api.escapeHtml(
      post.author.name
    )}</strong><span>${api.escapeHtml(post.author.role)}</span></div>`;
  }

  content.innerHTML = post.content;

  // Share
  const shareButton = document.getElementById("post-share");
  if (shareButton) {
    shareButton.addEventListener("click", () => {
      const url = window.location.href;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(url)
          .then(() => api.showToast("Story link copied to clipboard"))
          .catch(() => api.showToast("Copy the URL from your address bar", "info"));
      } else {
        api.showToast("Copy the URL from your address bar", "info");
      }
    });
  }

  // Related stories
  const relatedGrid = document.getElementById("post-related");
  if (relatedGrid) {
    const related = [];
    const push = (entry) => {
      if (!entry || entry.slug === post.slug) return;
      if (related.some((item) => item.slug === entry.slug)) return;
      related.push(entry);
    };

    posts.filter((entry) => entry.category === post.category).forEach(push);
    posts.filter((entry) => entry.slug !== post.slug).forEach(push);

    relatedGrid.innerHTML = related
      .slice(0, 3)
      .map(
        (entry) => `<article class="journal-card">
          <a class="journal-card__media" href="./post.html?slug=${encodeURIComponent(
            entry.slug
          )}" aria-label="Read ${api.escapeHtml(entry.title)}">
            <img src="${entry.image}" alt="${api.escapeHtml(
              entry.imageAlt
            )}" width="920" height="620" loading="lazy" />
            <span class="journal-card__category">${api.escapeHtml(
              entry.category
            )}</span>
          </a>
          <div class="journal-card__body">
            <div class="journal-card__meta"><span>${formatDate(
              entry.date
            )}</span><span>${entry.readTime} min read</span></div>
            <h3><a href="./post.html?slug=${encodeURIComponent(entry.slug)}">${api.escapeHtml(
              entry.title
            )}</a></h3>
          </div>
        </article>`
      )
      .join("");
  }
})();
