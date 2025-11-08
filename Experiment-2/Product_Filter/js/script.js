const products = [
  { name: "T-Shirt", category: "Clothing" },
  { name: "Jeans", category: "Clothing" },
  { name: "Headphones", category: "Electronics" },
  { name: "Smartphone", category: "Electronics" },
  { name: "Novel", category: "Books" },
  { name: "Cookbook", category: "Books" }
];

const productList = document.getElementById("productList");
const filter = document.getElementById("filter");

function displayProducts(category) {
  productList.innerHTML = "";

  const filtered = category === "All" 
    ? products 
    : products.filter(item => item.category === category);

  filtered.forEach(item => {
    const div = document.createElement("div");
    div.className = "product-item";
    div.textContent = item.name;
    productList.appendChild(div);
  });
}

filter.addEventListener("change", () => {
  displayProducts(filter.value);
});

displayProducts("All"); // Load all products by default
