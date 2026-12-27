/**
 * Página inicial: aplica configurações e renderiza destaques.
 */
(function () {
  const config = window.SITE_CONFIG || {};

  function getCategoryLabel(categoryId) {
    const cats = window.PRODUCT_CATEGORIES || [];
    const found = cats.find((c) => c.id === categoryId);
    return found ? found.label : categoryId;
  }

  function applyHero() {
    const hero = config.hero || {};
    const img = document.getElementById("hero-image");
    const badge = document.getElementById("hero-badge");
    const title = document.getElementById("hero-title");
    const subtitle = document.getElementById("hero-subtitle");

    if (img && hero.image) {
      img.src = hero.image;
      img.alt = hero.imageAlt || "Imagem de destaque";
    }
    if (badge && hero.badge) badge.textContent = hero.badge;
    if (title && hero.title) title.textContent = hero.title;
    if (subtitle && hero.subtitle) subtitle.textContent = hero.subtitle;
  }

  function applyAbout() {
    const about = config.about || {};
    const eyebrow = document.getElementById("about-eyebrow");
    const title = document.getElementById("about-title");
    const text = document.getElementById("about-text");
    const img = document.getElementById("about-image");
    const highlights = document.getElementById("about-highlights");

    if (eyebrow && about.eyebrow) eyebrow.textContent = about.eyebrow;
    if (title && about.title) title.textContent = about.title;
    if (text && about.text) text.textContent = about.text;
    if (img && about.image) {
      img.src = about.image;
      img.alt = about.imageAlt || "Imagem do estabelecimento";
    }

    if (highlights && Array.isArray(about.highlights) && about.highlights.length) {
      highlights.innerHTML = about.highlights.map((item) => `
        <div class="highlight-item">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </div>
      `).join("");
    }
  }

  function escapeHtml(str) {
    if (window.Utils && window.Utils.escapeHtml) return window.Utils.escapeHtml(str);
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  }

  function renderFeatured() {
    const container = document.getElementById("featured-products");
    if (!container) return;

    const products = (window.PRODUCTS || []).slice();
    let featured = products.filter((p) => p.featured).slice(0, 4);
    if (featured.length < 4) {
      // Completa com outros produtos se houver poucos destaques
      const ids = new Set(featured.map((p) => p.id));
      for (const p of products) {
        if (featured.length >= 4) break;
        if (!ids.has(p.id)) featured.push(p);
      }
    }

    if (!featured.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>Nenhum produto cadastrado</h3>
          <p>Adicione produtos no arquivo <strong>js/products.js</strong> para exibi-los aqui.</p>
          <a class="btn btn-primary btn-sm" href="cardapio.html">Ir para o cardápio</a>
        </div>`;
      return;
    }

    container.innerHTML = featured.map((product) => productCard(product)).join("");

    container.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-add-to-cart");
        if (id && window.Utils) window.Utils.handleAddToCart(id, btn);
      });
    });
  }

  function productCard(product) {
    const price = window.Cart ? window.Cart.formatPrice(product.price) : `R$ ${Number(product.price).toFixed(2)}`;
    const category = getCategoryLabel(product.category);
    const safeName = escapeHtml(product.name);
    const safeDesc = escapeHtml(product.description);
    const safeImg = escapeHtml(product.image);
    const safeCategory = escapeHtml(category);

    return `
      <article class="product-card reveal">
        <div class="product-media">
          <img src="${safeImg}" alt="${safeName}" loading="lazy" width="800" height="720">
          <span class="product-badge">${safeCategory}</span>
        </div>
        <div class="product-body">
          <p class="product-category">${safeCategory}</p>
          <h3 class="product-name">${safeName}</h3>
          <p class="product-desc">${safeDesc}</p>
          <div class="product-footer">
            <span class="product-price">${price}</span>
            <button class="btn-add" type="button" data-add-to-cart="${escapeHtml(product.id)}" aria-label="Adicionar ${safeName} ao carrinho">Adicionar</button>
          </div>
        </div>
      </article>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyHero();
    applyAbout();
    renderFeatured();

    // Re-observar elementos reveal criados dinamicamente
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
      items.forEach((el) => observer.observe(el));
    } else {
      items.forEach((el) => el.classList.add("is-visible"));
    }
  });
})();
