/**
 * Página do carrinho: itens, totais, dados do cliente e envio pelo WhatsApp.
 */
(function () {
  const config = window.SITE_CONFIG || {};

  const itemsEl = document.getElementById("cart-items");
  const emptyEl = document.getElementById("cart-empty");
  const countEl = document.getElementById("cart-items-count");
  const clearBtn = document.getElementById("clear-cart-btn");
  const subtotalEl = document.getElementById("summary-subtotal");
  const deliveryEl = document.getElementById("summary-delivery");
  const totalEl = document.getElementById("summary-total");
  const deliveryNoteEl = document.getElementById("delivery-note");
  const form = document.getElementById("checkout-form");
  const alertEl = document.getElementById("checkout-alert");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const orderTypeSelect = document.getElementById("order-type");
  const addressField = document.getElementById("address-field");
  const addressInput = document.getElementById("customer-address");
  const paymentSelect = document.getElementById("payment-method");
  const notesInput = document.getElementById("order-notes");
  const submitBtn = document.getElementById("whatsapp-submit");

  function escapeHtml(str) {
    if (window.Utils && window.Utils.escapeHtml) return window.Utils.escapeHtml(str);
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  }

  function formatPrice(v) {
    return window.Cart ? window.Cart.formatPrice(v) : `R$ ${Number(v || 0).toFixed(2)}`;
  }

  function getFee() {
    const fee = Number(config.deliveryFee) || 0;
    return fee > 0 ? fee : 0;
  }

  function hasFixedFee() {
    return getFee() > 0;
  }

  function getOrderTotal(subtotal) {
    return subtotal + (hasFixedFee() ? getFee() : 0);
  }

  function setupPaymentOptions() {
    if (!paymentSelect) return;
    const methods = Array.isArray(config.paymentMethods) && config.paymentMethods.length
      ? config.paymentMethods
      : ["Pix", "Cartão de crédito", "Cartão de débito", "Dinheiro"];
    paymentSelect.innerHTML = `<option value="A combinar">A combinar</option>` +
      methods.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join("");
  }

  function setupDeliveryNote() {
    if (!deliveryNoteEl) return;
    deliveryNoteEl.textContent = hasFixedFee()
      ? `Taxa de entrega: ${formatPrice(getFee())}. ${config.deliveryNote || ""}`.trim()
      : (config.deliveryNote || "Taxa de entrega e tempo estimado serão confirmados pelo WhatsApp.");
  }

  function formatInternationalPhone(raw) {
    let value = String(raw || "").trim();
    if (!value) return "";
    const hasPlus = value.indexOf("+") !== -1;
    let digits = value.replace(/\D/g, "").slice(0, 15);
    if (!digits) return hasPlus ? "+" : "";

    // Mantém formato legível com espaços (estilo internacional/Telegram)
    const format = (cc, rest, groups) => {
      const parts = [cc];
      let i = 0;
      for (const size of groups) {
        if (i >= rest.length) break;
        parts.push(rest.slice(i, i + size));
        i += size;
      }
      if (i < rest.length) parts.push(rest.slice(i));
      return "+" + parts.filter(Boolean).join(" ");
    };

    // Angola: +244 927 023 910
    if (digits.startsWith("244")) {
      return format("244", digits.slice(3), [3, 3, 3]);
    }
    // Brasil: +55 11 99999 9999
    if (digits.startsWith("55")) {
      const rest = digits.slice(2);
      if (rest.length <= 2) return format("55", rest, [2]);
      const ddd = rest.slice(0, 2);
      const local = rest.slice(2);
      const localGroups = local.length > 8 ? [5, 4] : [4, 4];
      const parts = ["55", ddd];
      let i = 0;
      for (const size of localGroups) {
        if (i >= local.length) break;
        parts.push(local.slice(i, i + size));
        i += size;
      }
      if (i < local.length) parts.push(local.slice(i));
      return "+" + parts.filter(Boolean).join(" ");
    }
    // EUA/Canadá: +1 415 555 2671
    if (digits.startsWith("1")) {
      return format("1", digits.slice(1), [3, 3, 4]);
    }
    // Portugal: +351 912 345 678
    if (digits.startsWith("351")) {
      return format("351", digits.slice(3), [3, 3, 3]);
    }

    // Genérico: detecta código de país (2-3 dígitos) e agrupa o restante
    const ccLen = digits.length > 12 ? 3 : 2;
    const cc = digits.slice(0, Math.min(ccLen, digits.length));
    const rest = digits.slice(cc.length);
    if (!rest) return "+" + cc;
    return format(cc, rest, [3, 3, 4]);
  }

  function syncPhoneValue() {
    if (!phoneInput) return;
    const formatted = formatInternationalPhone(phoneInput.value);
    phoneInput.value = formatted;
  }

  function setupPhoneField() {
    if (!phoneInput) return;
    phoneInput.addEventListener("input", () => {
      const posEnd = phoneInput.selectionEnd === phoneInput.value.length;
      syncPhoneValue();
      if (posEnd) {
        try { phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length); } catch (e) {}
      }
    });
    phoneInput.addEventListener("blur", syncPhoneValue);
  }

  function updateAddressVisibility() {
    if (!addressField || !orderTypeSelect) return;
    const isDelivery = orderTypeSelect.value === "entrega";
    addressField.style.display = isDelivery ? "flex" : "none";
    addressInput.required = isDelivery;
    if (!isDelivery) clearFieldError(addressInput, "error-address");
  }

  function setFieldError(input, errorId, show) {
    if (!input) return;
    input.classList.toggle("has-error", !!show);
    input.setAttribute("aria-invalid", String(!!show));
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.classList.toggle("is-visible", !!show);
  }

  function clearFieldError(input, errorId) {
    setFieldError(input, errorId, false);
  }

  function showAlert(message) {
    if (!alertEl) return;
    alertEl.textContent = message;
    alertEl.className = "form-alert error is-visible";
  }

  function clearAlert() {
    if (!alertEl) return;
    alertEl.textContent = "";
    alertEl.className = "form-alert error";
  }

  function renderCart() {
    const items = window.Cart ? window.Cart.getEnrichedCart() : [];
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    if (countEl) {
      countEl.textContent = `${count} ${count === 1 ? "item" : "itens"}`;
    }

    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (deliveryEl) deliveryEl.textContent = hasFixedFee() ? formatPrice(getFee()) : "A combinar";
    if (totalEl) totalEl.textContent = formatPrice(getOrderTotal(subtotal));

    if (submitBtn) {
      const disabled = items.length === 0;
      submitBtn.disabled = disabled;
      submitBtn.setAttribute("aria-disabled", String(disabled));
    }

    if (clearBtn) clearBtn.style.display = items.length ? "" : "none";

    if (!items.length) {
      if (itemsEl) itemsEl.innerHTML = "";
      if (emptyEl) emptyEl.style.display = "block";
      return;
    }

    if (emptyEl) emptyEl.style.display = "none";

    if (itemsEl) {
      itemsEl.innerHTML = items.map((item) => {
        const lineTotal = item.price * item.quantity;
        const safeName = escapeHtml(item.name);
        const safeImg = escapeHtml(item.image || "assets/images/favicon.svg");
        return `
          <div class="cart-item" data-cart-item="${escapeHtml(item.id)}">
            <img class="cart-item-img" src="${safeImg}" alt="${safeName}" loading="lazy" width="96" height="96">
            <div class="cart-item-info">
              <div class="cart-item-name">${safeName}</div>
              <div class="cart-item-price">${formatPrice(item.price)} cada</div>
              <div class="cart-item-controls">
                <div class="qty-control" role="group" aria-label="Quantidade de ${safeName}">
                  <button class="qty-btn" type="button" data-qty-dec="${escapeHtml(item.id)}" aria-label="Diminuir quantidade de ${safeName}">Menos</button>
                  <span class="qty-value" aria-live="polite">${item.quantity}</span>
                  <button class="qty-btn" type="button" data-qty-inc="${escapeHtml(item.id)}" aria-label="Aumentar quantidade de ${safeName}">Mais</button>
                </div>
                <button class="cart-remove" type="button" data-remove="${escapeHtml(item.id)}">Remover</button>
              </div>
            </div>
            <div class="cart-item-total">${formatPrice(lineTotal)}</div>
          </div>
        `;
      }).join("");

      itemsEl.querySelectorAll("[data-qty-inc]").forEach((btn) => {
        btn.addEventListener("click", () => window.Cart.increment(btn.getAttribute("data-qty-inc")));
      });
      itemsEl.querySelectorAll("[data-qty-dec]").forEach((btn) => {
        btn.addEventListener("click", () => window.Cart.decrement(btn.getAttribute("data-qty-dec")));
      });
      itemsEl.querySelectorAll("[data-remove]").forEach((btn) => {
        btn.addEventListener("click", () => window.Cart.removeItem(btn.getAttribute("data-remove")));
      });
    }
  }

  /**
   * Monta a mensagem organizada do WhatsApp.
   * Exposta em window.buildWhatsappMessage para facilitar testes.
   */
  function buildWhatsappMessage(formValues, items) {
    const name = String(formValues.name || "").trim();
    const phone = String(formValues.phone || "").trim();
    const orderType = formValues.orderType === "entrega" ? "Entrega" : "Retirada no local";
    const address = String(formValues.address || "").trim();
    const payment = String(formValues.payment || "A combinar").trim();
    const notes = String(formValues.notes || "").trim();

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const fee = hasFixedFee() ? getFee() : 0;
    const total = subtotal + fee;
    const storeName = String(config.siteName || "").trim();

    const lines = [];
    lines.push(storeName ? `*Novo pedido — ${storeName}*` : "*Novo pedido*");
    lines.push("");
    lines.push(`*Cliente:* ${name}`);
    if (phone) lines.push(`*Telefone:* ${phone}`);
    lines.push(`*Tipo:* ${orderType}`);
    if (orderType === "Entrega" && address) lines.push(`*Endereço:* ${address}`);
    lines.push("");
    lines.push("*Itens do pedido:*");

    items.forEach((item, index) => {
      const lineTotal = item.price * item.quantity;
      lines.push(`${index + 1}. ${item.quantity}x ${item.name} — ${formatPrice(lineTotal)}`);
    });

    lines.push("");
    lines.push(`*Subtotal:* ${formatPrice(subtotal)}`);
    if (hasFixedFee()) {
      lines.push(`*Taxa de entrega:* ${formatPrice(fee)}`);
      lines.push(`*Total:* ${formatPrice(total)}`);
    } else {
      lines.push("*Taxa de entrega:* A combinar");
      lines.push(`*Total (sem taxa):* ${formatPrice(total)}`);
    }
    lines.push(`*Pagamento:* ${payment}`);
    if (notes) {
      lines.push("");
      lines.push(`*Observações:* ${notes}`);
    }

    return lines.join("\n");
  }

  function handleSubmit(e) {
    e.preventDefault();
    clearAlert();
    syncPhoneValue();

    const items = window.Cart ? window.Cart.getEnrichedCart() : [];
    if (!items.length) {
      showAlert("Seu carrinho está vazio. Adicione produtos antes de finalizar o pedido.");
      return;
    }

    const name = (nameInput && nameInput.value || "").trim();
    let valid = true;

    if (!name) {
      setFieldError(nameInput, "error-name", true);
      valid = false;
    } else {
      clearFieldError(nameInput, "error-name");
    }

    if (orderTypeSelect && orderTypeSelect.value === "entrega") {
      const address = (addressInput && addressInput.value || "").trim();
      if (!address) {
        setFieldError(addressInput, "error-address", true);
        valid = false;
      } else {
        clearFieldError(addressInput, "error-address");
      }
    }

    if (!valid) {
      showAlert("Preencha os campos obrigatórios destacados.");
      const firstError = form.querySelector(".has-error");
      if (firstError) firstError.focus();
      return;
    }

    const values = {
      name,
      phone: (phoneInput && phoneInput.value || "").trim(),
      orderType: (orderTypeSelect && orderTypeSelect.value) || "retirada",
      address: (addressInput && addressInput.value || "").trim(),
      payment: (paymentSelect && paymentSelect.value) || "A combinar",
      notes: (notesInput && notesInput.value || "").trim()
    };

    const message = buildWhatsappMessage(values, items);
    const link = window.Utils ? window.Utils.getWhatsappLink(message) : "#";

    if (link === "#") {
      showAlert("O número do WhatsApp não foi configurado em js/config.js.");
      return;
    }

    window.open(link, "_blank", "noopener,noreferrer");
    window.Utils.showToast("Pedido preparado! Confirme o envio no WhatsApp.", "success");
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupPaymentOptions();
    setupDeliveryNote();
    setupPhoneField();
    updateAddressVisibility();
    renderCart();

    window.addEventListener("cart:updated", renderCart);
    window.addEventListener("storage", (e) => {
      if (e.key && e.key.indexOf("site_cart_") === 0) renderCart();
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (window.confirm("Deseja limpar todos os itens do carrinho?")) {
          window.Cart.clearCart();
          window.Utils.showToast("Carrinho limpo.", "success");
        }
      });
    }

    if (orderTypeSelect) {
      orderTypeSelect.addEventListener("change", () => {
        updateAddressVisibility();
        clearAlert();
      });
    }

    if (nameInput) {
      nameInput.addEventListener("input", () => clearFieldError(nameInput, "error-name"));
    }
    if (addressInput) {
      addressInput.addEventListener("input", () => clearFieldError(addressInput, "error-address"));
    }

    if (form) form.addEventListener("submit", handleSubmit);

    // Expor para testes automatizados
    window.buildWhatsappMessage = buildWhatsappMessage;
  });
})();
