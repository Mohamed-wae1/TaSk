const cartDiv = document.getElementById("cart");

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function displayCart() {
  const cart = getCart();

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty</p>";
    return;
  }

  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    cartDiv.innerHTML += `
      <div class="cart-item">
        <img src="${item.thumbnail}" alt="${item.title}">
        <div class="info">
          <h3>${item.title}</h3>
          <p class="price">$${item.price}</p>
        </div>
        <div class="qty">
          <button data-action="minus" data-id="${item.id}">-</button>
          <span>${item.quantity}</span>
          <button data-action="plus" data-id="${item.id}">+</button>
        </div>
        <p>$${(item.price * item.quantity).toFixed(2)}</p>
        <button class="remove" data-action="remove" data-id="${item.id}">Remove</button>
      </div>
    `;
  });

  cartDiv.innerHTML += `<p class="total">Total: $${total.toFixed(2)}</p>`;
}

cartDiv.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  let cart = getCart();
  const item = cart.find((p) => p.id === id);

  if (btn.dataset.action === "plus") {
    item.quantity++;
  }

  if (btn.dataset.action === "minus") {
    item.quantity--;
    if (item.quantity === 0) {
      cart = cart.filter((p) => p.id !== id);
    }
  }

  if (btn.dataset.action === "remove") {
    cart = cart.filter((p) => p.id !== id);
  }

  saveCart(cart);
  displayCart();
});

displayCart();