
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 1999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
  },
  {
    id: 3,
    name: "Casual Shoes",
    category: "Fashion",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
  },
  {
    id: 4,
    name: "Hand Bag",
    category: "Fashion",
    price: 999,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
  },
  {
    id: 5,
    name: "Table Lamp",
    category: "Home",
    price: 799,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400"
  },
  {
    id: 6,
    name: "Coffee Mug",
    category: "Home",
    price: 299,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400"
  }
];

let cart = [];
let currentCategory = "All";

function displayProducts() {
  const grid = document.getElementById("productGrid");
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = products.filter(product => {
    const matchName = product.name.toLowerCase().includes(search);
    const matchCategory =
      currentCategory === "All" ||
      product.category === currentCategory;

    return matchName && matchCategory;
  });

  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  filtered.forEach(product => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <p class="price">₹${product.price}</p>
        <button onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    `;
  });
}

function filterCategory(category) {
  currentCategory = category;
  displayProducts();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "Your cart is empty.";
  } else {
    cartItems.innerHTML = "";

    cart.forEach(item => {
      total += item.price * item.quantity;
      count += item.quantity;

      cartItems.innerHTML += `
        <div>
          <b>${item.name}</b><br>
          ₹${item.price} × ${item.quantity}
          <button onclick="removeItem(${item.id})">Remove</button>
        </div>
        <hr>
      `;
    });
  }

  document.getElementById("total").innerText =
    "Total: ₹" + total;

  document.getElementById("cartCount").innerText = count;
  document.getElementById("adminCartCount").innerText = count;
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Please add products to your cart first!");
    return;
  }

  alert("Demo checkout only. Backend payment is not connected yet.");
}

document.getElementById("search").addEventListener(
  "input",
  displayProducts
);

document.getElementById("productCount").innerText =
  products.length;

displayProducts();
updateCart();
alert("JavaScript Working Successfully!");