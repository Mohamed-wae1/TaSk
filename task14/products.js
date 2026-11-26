const productsDiv = document.getElementById("products");

async function getProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    displayProducts(data.products);
  } catch (error) {
    productsDiv.textContent = "Failed to load products";
    console.log(error);
  }
}

function displayProducts(products) {
  productsDiv.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p class="price">$${product.price}</p>
    `;

    // Save the id then open the product page
    card.addEventListener("click", () => {
      localStorage.setItem("productId", product.id);
      window.location.href = "product.html";
    });

    productsDiv.appendChild(card);
  });
}

getProducts();