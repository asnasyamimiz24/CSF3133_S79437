document.addEventListener("DOMContentLoaded", () => {
  const cartItems = [];

  const cartCountBadge = document.getElementById("cartCountBadge");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const clearCartButton = document.getElementById("clearCartButton");
  const toastEl = document.getElementById("addedToast");
  const toastMessage = document.getElementById("addedToastMessage");
  const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  const formatPrice = (num) => `RM ${num.toFixed(2)}`;

  const updateCartUI = () => {
    const totalQty = cartItems.reduce((total, entry) => total + entry.qty, 0);
    if (cartCountBadge) {
      cartCountBadge.textContent = String(totalQty);
    }

    if (!cartItemsContainer) return;

    if (cartItems.length === 0) {
      cartItemsContainer.innerHTML = '<p class="text-secondary mb-0">No items in your cart yet.</p>';
      return;
    }

    let totalAmount = 0;
    const listMarkup = cartItems
      .map((entry) => {
        const lineTotal = entry.price * entry.qty;
        totalAmount += lineTotal;
        return `
          <li class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <div class="fw-semibold">${entry.name}</div>
              <small class="text-secondary">${formatPrice(entry.price)} &times; ${entry.qty}</small>
            </div>
            <span class="fw-bold">${formatPrice(lineTotal)}</span>
          </li>
        `;
      })
      .join("");

    cartItemsContainer.innerHTML = `
      <ul class="list-group list-group-flush mb-3">${listMarkup}</ul>
      <div class="d-flex justify-content-between align-items-center pt-2 border-top">
        <span class="fw-bold">Total</span>
        <span class="fw-bold fs-5">${formatPrice(totalAmount)}</span>
      </div>
    `;
  };

  document.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-product");
      const price = parseFloat(btn.getAttribute("data-price"));
      if (!name || Number.isNaN(price)) return;

      const existing = cartItems.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cartItems.push({ name, price, qty: 1 });
      }

      updateCartUI();

      if (toastMessage && cartToast) {
        toastMessage.textContent = `Added "${name}" (${formatPrice(price)}) to cart.`;
        cartToast.show();
      }
    });
  });

  if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
      cartItems.length = 0;
      updateCartUI();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      alert("Thank you for contacting TechZone!");
      contactForm.reset();
    });
  }

  updateCartUI();
});