/**
 * Página de contato: horários, mapa e link de direções.
 */
(function () {
  const config = window.SITE_CONFIG || {};

  function escapeHtml(str) {
    if (window.Utils && window.Utils.escapeHtml) return window.Utils.escapeHtml(str);
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  }

  function renderHours() {
    const hours = Array.isArray(config.hours) ? config.hours : [];
    const footerList = document.getElementById("footer-hours");
    if (footerList) {
      if (hours.length) {
        footerList.innerHTML = hours.map((h) => `
          <li><span class="day">${escapeHtml(h.day)}</span><span class="time">${escapeHtml(h.time)}</span></li>
        `).join("");
        footerList.parentElement.style.display = "";
      } else {
        footerList.parentElement.style.display = "none";
      }
    }
  }

  function setupMap() {
    const panel = document.getElementById("map-panel");
    const query = String(config.mapQuery || config.addressFull || config.address || "").trim();

    const layout = panel ? panel.parentElement : null;

    if (!panel || !query) {
      if (panel) panel.style.display = "none";
      if (layout) layout.classList.remove("has-map");
      return;
    }

    const encoded = encodeURIComponent(query);
    panel.style.display = "block";
    if (layout) layout.classList.add("has-map");
    const caption = document.getElementById("map-caption");
    if (caption) caption.textContent = config.addressFull || config.address || "";
    const frame = document.getElementById("map-frame");
    if (frame) frame.src = `https://maps.google.com/maps?q=${encoded}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    const dir = document.getElementById("directions-link-map");
    if (dir) dir.href = `https://www.google.com/maps/search/?api=1&query=${encoded}`;
  }

  function setupSocialHint() {
    const hint = document.getElementById("social-hint");
    if (!hint) return;
    const hasSocial = !!(config.instagram || config.facebook || config.tiktok);
    hint.style.display = hasSocial ? "none" : "block";
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHours();
    setupMap();
    setupSocialHint();
  });
})();
