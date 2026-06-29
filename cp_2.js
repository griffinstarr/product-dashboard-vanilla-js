const API_URL = "https://www.course-api.com/javascript-store-products";

function fetchProductsThen() {
  fetch(API_URL)
    .then((response) => response.json())
    .then((data) => {
      data.forEach((product) => {
        console.log(product.fields.name);
      });
    })
    .catch((error) => {
      console.log(`An error occurred: ${error.message}`);
    });
}

async function fetchProductsAsync() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    displayProducts(data);
  } catch (error) {
    handleError(error);
  }
}

function displayProducts(products) {
  const container = document.getElementById("product-container");
  container.innerHTML = "";

  products.slice(0, 5).forEach((product) => {
    const { name, price, image } = product.fields;

    const card = document.createElement("div");
    card.classList.add("product-card");

    const img = document.createElement("img");
    img.src = image[0].url;
    img.alt = name;

    const title = document.createElement("h3");
    title.textContent = name;

    const priceTag = document.createElement("p");
    priceTag.textContent = `$${(price / 100).toFixed(2)}`;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(priceTag);
    container.appendChild(card);
  });
}

function handleError(error) {
  console.log(`An error occurred: ${error.message}`);

  const container = document.getElementById("product-container");
  if (container) {
    container.innerHTML = `<p class="error-message">An error occurred: ${error.message}</p>`;
  }
}

fetchProductsThen();
fetchProductsAsync();