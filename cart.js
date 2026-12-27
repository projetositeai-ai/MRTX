/**
 * Carrinho de compras (persistido em localStorage).
 * Funciona em hospedagem estática (GitHub Pages).
 */
(function () {
  const STORAGE_KEY = "site_cart_v1";

  function safeParse(value, fallback) {
    try {
      return JSON.parse(value);
    } catch (e) {
      return fallback;
    }
  }

  function getCart() {
    const raw = localStorage.getItem(STORAGE_KEY);
    const items = safeParse(raw, []);
    if (!Array.isArray(items)) return [];
    return items
      .filter((item) => item && typeof item.id === "string" && typeof item.quantity === "number")
      .map((item) => ({
        id: String(item.id),
        name: String(item.name || ""),
        price: Number(item.price) || 0,
        image: String(item.image || ""),
        quantity: Math.max(1, Math.min(99, Math.floor(item.quantity)))
      }));
  }

  function saveCart(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("cart:updated", { detail: { items } }));
  }

  function getProductById(id) {
    const products = window.PRODUCTS || [];
    return products.find((p) => p.id === id) || null;
  }

  function addItem(productId, quantity) {
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));
    const product = getProductById(productId);
    if (!product) return getCart();

    const cart = getCart();
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.quantity = Math.min(99, existing.quantity + qty);
      // Atualiza dados caso o produto tenha mudado
      existing.name = product.name;
      existing.price = product.price;
      existing.image = product.image;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: Number(product.price) || 0,
        image: product.image || "",
        quantity: qty
      });
    }
    saveCart(cart);
    return cart;
  }

  function removeItem(productId) {
    const cart = getCart().filter((item) => item.id !== productId);
    saveCart(cart);
    return cart;
  }

  function updateQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find((i) => i.id === productId);
    if (!item) return cart;

    const qty = Math.floor(Number(quantity) || 0);
    if (qty <= 0) {
      return removeItem(productId);
    }
    item.quantity = Math.min(99, qty);
    saveCart(cart);
    return cart;
  }

  function increment(productId) {
    const cart = getCart();
    const item = cart.find((i) => i.id === productId);
    if (!item) return addItem(productId, 1);
    return updateQuantity(productId, item.quantity + 1);
  }

  function decrement(productId) {
    const cart = getCart();
    const item = cart.find((i) => i.id === productId);
    if (!item) return cart;
    return updateQuantity(productId, item.quantity - 1);
  }

  function clearCart() {
    saveCart([]);
    return [];
  }

  function getCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
  }

  function getTotal() {
    return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  function formatPrice(value) {
    const number = Number(value) || 0;
    const formatted = Math.abs(number).toFixed(2).replace(".", ",");
    return `${number < 0 ? "- " : ""}R$ ${formatted}`;
  }

  // Resolve dados atuais do catálogo (nome/preço/imagem) para exibição
  function getEnrichedCart() {
    return getCart().map((item) => {
      const product = getProductById(item.id);
      if (product) {
        return {
          ...item,
          name: product.name,
          price: Number(product.price) || 0,
          image: product.image || item.image,
          description: product.description || ""
        };
      }
      return { ...item, description: "" };
    });
  }

  window.Cart = {
    getCart,
    getEnrichedCart,
    saveCart,
    addItem,
    removeItem,
    updateQuantity,
    increment,
    decrement,
    clearCart,
    getCount,
    getTotal,
    formatPrice
  };
})();
