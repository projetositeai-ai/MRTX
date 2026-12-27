/**
 * UI compartilhada (header, menu mobile, rodapé, animações, utilitários).
 */
(function () {
  const config = window.SITE_CONFIG || {};

  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  function getWhatsappLink(message) {
    const phone = String(config.whatsapp || "").replace(/\D/g, "");
    const text = encodeURIComponent(message || "");
    if (!phone) return "#";
    return `https://wa.me/${phone}${text ? `?text=${text}` : ""}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) el.textContent = value;
  }

  function setHref(id, value) {
    const el = document.getElementById(id);
    if (el && value) el.setAttribute("href", value);
  }

  function setupBrand() {
    qsa("[data-site-name]").forEach((el) => { el.textContent = config.siteName ? `${config.siteName} — ` : ""; });
    qsa("[data-site-tagline]").forEach((el) => { el.textContent = config.tagline || ""; });
    qsa("[data-site-description]").forEach((el) => { el.textContent = config.description || ""; });
    qsa("[data-logo]").forEach((el) => {
      if (config.logo) {
        el.setAttribute("src", config.logo);
        el.setAttribute("alt", config.siteName ? `Logo ${config.siteName}` : "Logotipo");
        el.style.display = "";
      } else {
        el.style.display = "none";
      }
    });

    // WhatsApp links
    const waDefault = getWhatsappLink(config.siteName
      ? `Olá! Gostaria de fazer um pedido no ${config.siteName}.`
      : "Olá! Gostaria de fazer um pedido.");
    qsa("[data-whatsapp-link]").forEach((el) => {
      el.setAttribute("href", waDefault);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
    qsa("[data-whatsapp-display]").forEach((el) => { el.textContent = config.whatsappDisplay || config.phoneDisplay || ""; });

    // Endereço (opcional: ocultado quando não configurado)
    qsa("[data-address]").forEach((el) => {
      const value = config.addressFull || config.address || "";
      el.textContent = value;
      const wrapper = el.closest(".footer-contact-number, .contact-card");
      if (wrapper) wrapper.style.display = value ? "" : "none";
    });
    qsa("[data-address-short]").forEach((el) => {
      el.textContent = config.address || "";
      el.style.display = config.address ? "" : "none";
    });
    qsa("[data-city]").forEach((el) => { el.textContent = config.city || ""; });
    qsa("[data-hours-short]").forEach((el) => {
      const short = config.hoursShort || "";
      el.textContent = short;
      el.style.display = short ? "" : "none";
    });
    qsa("[data-email]").forEach((el) => {
      el.textContent = config.email || "";
      if (el.tagName === "A") el.setAttribute("href", `mailto:${config.email || ""}`);
    });
    qsa("[data-phone-display]").forEach((el) => { el.textContent = config.phoneDisplay || ""; });

    // Horários no rodapé (opcional: ocultado quando não configurado)
    const footerHours = qs("#footer-hours");
    if (footerHours) {
      const hours = Array.isArray(config.hours) ? config.hours : [];
      if (hours.length) {
        footerHours.innerHTML = hours.map((h) => `
          <li><span class="day">${escapeHtml(h.day)}</span><span class="time">${escapeHtml(h.time)}</span></li>
        `).join("");
        footerHours.parentElement.style.display = "";
      } else {
        footerHours.parentElement.style.display = "none";
      }
    }

    // Social links
    const ig = qs("[data-instagram-link]");
    if (ig) {
      if (config.instagram) { ig.href = config.instagram; ig.style.display = ""; }
      else { ig.style.display = "none"; }
    }
    const fb = qs("[data-facebook-link]");
    if (fb) {
      if (config.facebook) { fb.href = config.facebook; fb.style.display = ""; }
      else { fb.style.display = "none"; }
    }
    const tk = qs("[data-tiktok-link]");
    if (tk) {
      if (config.tiktok) { tk.href = config.tiktok; tk.style.display = ""; }
      else { tk.style.display = "none"; }
    }
    const socialCard = qs("#social-card");
    if (socialCard) {
      socialCard.style.display = (config.instagram || config.facebook || config.tiktok) ? "" : "none";
    }

    // Footer year
    const year = qs("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());

    // Page title fallback
    if (document.body.dataset.page === "home") {
      document.title = config.siteName ? `${config.siteName} | Cardápio e pedidos` : "Cardápio e pedidos";
    }
  }

  function setupHeader() {
    const header = qs(".site-header");
    const toggle = qs(".nav-toggle");
    const nav = qs(".main-nav");

    function setHeaderState() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    }

    window.addEventListener("scroll", setHeaderState, { passive: true });
    setHeaderState();

    if (toggle && nav) {
      function setNavOpen(isOpen) {
        nav.classList.toggle("is-open", isOpen);
        toggle.classList.toggle("is-open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
        toggle.textContent = isOpen ? "Fechar" : "Menu";
        document.body.classList.toggle("nav-open", isOpen);
      }

      toggle.addEventListener("click", () => {
        setNavOpen(!nav.classList.contains("is-open"));
      });

      // Fechar ao clicar em link
      qsa("a", nav).forEach((link) => {
        link.addEventListener("click", () => setNavOpen(false));
      });

      // Fechar ao clicar fora
      document.addEventListener("click", (e) => {
        if (!nav.classList.contains("is-open")) return;
        if (header && header.contains(e.target)) return;
        setNavOpen(false);
      });

      // Fechar no resize para desktop
      window.addEventListener("resize", () => {
        if (window.innerWidth > 920) setNavOpen(false);
      });
    }

    // Active nav link
    const current = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    qsa(".main-nav a[data-nav]").forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      const isHome = (current === "" || current === "index.html") && (href === "index.html" || href === "./index.html");
      const match = href === current || href === `./${current}` || isHome;
      link.classList.toggle("is-active", !!match);
      if (match) link.setAttribute("aria-current", "page");
    });
  }

  function updateCartBadge() {
    const count = window.Cart ? window.Cart.getCount() : 0;
    qsa("[data-cart-count]").forEach((el) => {
      el.textContent = String(count);
      el.classList.toggle("is-empty", count === 0);
      el.setAttribute("aria-label", `${count} ${count === 1 ? "item" : "itens"} no carrinho`);
    });
  }

  function setupCartBadge() {
    updateCartBadge();
    window.addEventListener("cart:updated", updateCartBadge);
    window.addEventListener("storage", (e) => {
      if (e.key && e.key.indexOf("site_cart_") === 0) updateCartBadge();
    });
  }

  // Toast de feedback
  let toastTimer = null;
  function showToast(message, type) {
    let toast = qs(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = `toast toast--${type || "success"} is-visible`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function setupReveal() {
    const items = qsa(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    items.forEach((el) => observer.observe(el));
  }

  // Utilitário para botões "adicionar ao carrinho"
  function handleAddToCart(productId, button) {
    if (!window.Cart) return;
    window.Cart.addItem(productId, 1);
    showToast("Produto adicionado ao carrinho.", "success");

    if (button) {
      button.classList.add("is-added");
      const original = button.innerHTML;
      button.textContent = "Adicionado";
      setTimeout(() => {
        button.classList.remove("is-added");
        button.innerHTML = original;
      }, 900);
    }
  }

  // Expor utilitários
  window.Utils = {
    qs,
    qsa,
    getWhatsappLink,
    escapeHtml,
    formatPrice: (v) => (window.Cart ? window.Cart.formatPrice(v) : String(v)),
    showToast,
    handleAddToCart,
    config
  };

  document.addEventListener("DOMContentLoaded", () => {
    setupBrand();
    setupHeader();
    setupCartBadge();
    setupReveal();
  });
})();
