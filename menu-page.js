/**
 * Página do cardápio: filtros, busca e listagem de produtos.
 */
(function () {
  const products = window.PRODUCTS || [];
  const categories = window.PRODUCT_CATEGORIES || [{ id: "todos", label: "Todos" }];

  const filtersEl = document.getElementById("category-filters");
  const gridEl = document.getElementById("menu-products");
  const countEl = document.getElementById("menu-count");
  const searchEl = document.getElementById("menu-search");
  const emptyEl = document.getElementById("menu-empty");
  const clearBtn = document.getElementById("clear-filters");

  let activeCategory = "todos";
  let searchTerm = "";

  function escapeHtml(str) {
    if (window.Utils && window.Utils.escapeHtml) return window.Utils.escapeHtml(str);
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  }

  function getCategoryLabel(categoryId) {
    const found = categories.find((c) => c.id === categoryId);
    return found ? found.label : categoryId;
  }

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getInitialStateFromURL() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("categoria");
    const q = params.get("q");
    if (cat && categories.some((c) => c.id === cat)) activeCategory = cat;
    if (q) {
      searchTerm = q;
      if (searchEl) searchEl.value = q;
    }
  }

  function syncURL() {
    const params = new URLSearchParams();
    if (activeCategory && activeCategory !== "todos") params.set("categoria", activeCategory);
    if (searchTerm) params.set("q", searchTerm);
    const query = params.toString();
    const newUrl = window.location.pathname + (query ? `?${query}` : "");
    window.history.replaceState(null, "", newUrl);
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = categories.map((cat) => `
      <button
        type="button"
        class="filter-btn ${cat.id === activeCategory ? "is-active" : ""}"
        data-category="${escapeHtml(cat.id)}"
        aria-pressed="${cat.id === activeCategory ? "true" : "false"}"
      >
        ${escapeHtml(cat.label)}
      </button>
    `).join("");

    filtersEl.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category") || "todos";
        renderFilters();
        renderProducts();
        syncURL();
      });
    });
  }

  function getFilteredProducts() {
    const term = normalize(searchTerm.trim());
    return products.filter((p) => {
      const matchCategory = activeCategory === "todos" || p.category === activeCategory;
      if (!matchCategory) return false;
      if (!term) return true;
      const hay = normalize(`${p.name} ${p.description} ${getCategoryLabel(p.category)}`);
      return hay.indexOf(term) !== -1;
    });
  }

  function renderProducts() {
    if (!gridEl) return;
    const filtered = getFilteredProducts();

    if (countEl) {
      const total = filtered.length;
      const label = total === 1 ? "produto encontrado" : "produtos encontrados";
      countEl.textContent = `${total} ${label}`;
    }

    if (!filtered.length) {
      gridEl.innerHTML = "";
      if (emptyEl) emptyEl.style.display = "block";
      return;
    }

    if (emptyEl) emptyEl.style.display = "none";
    gridEl.innerHTML = filtered.map((product) => productCard(product)).join("");

    gridEl.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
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
      <article class="product-card">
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

  function bindEvents() {
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        searchTerm = e.target.value || "";
        renderProducts();
        syncURL();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        activeCategory = "todos";
        searchTerm = "";
        if (searchEl) searchEl.value = "";
        renderFilters();
        renderProducts();
        syncURL();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    getInitialStateFromURL();
    renderFilters();
    renderProducts();
    bindEvents();
  });
})();
