const details = document.getElementById("details");

async function getProduct() {
  const id = localStorage.getItem("productId");

  if (!id) {
    details.textContent = "No product selected";
    return;
  }

  try {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const product = await response.json();
    displayProduct(product);
  } catch (error) {
    details.textContent = "Failed to load product";
    console.log(error);
  }
}

function displayProduct(product) {
  details.innerHTML = `
    <div class="details">
      <img src="${product.thumbnail}" alt="${product.title}">
      <div class="info">
        <h2>${product.title}</h2>
        <p class="price">$${product.price}</p>
        <p>${product.description}</p>
        <p>Brand: ${product.brand || "-"}</p>
        <p>Category: ${product.category}</p>
        <p>Rating: ${product.rating}</p>
        <p>Stock: ${product.stock}</p>
      </div>
    </div>
  `;
}

getProduct();