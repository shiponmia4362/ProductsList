// app.js
import { db } from './firebase.js';
import { collection, getDocs, addDoc, Timestamp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

let cart = [];
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const checkoutForm = document.getElementById("checkout-form");

// Load products
async function loadProducts() {
  const querySnapshot = await getDocs(collection(db, "products"));
  let html = "";
  querySnapshot.forEach((doc) => {
    const p = doc.data();
    html += `<div class="product">
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <p>৳${p.price}</p>
      <button onclick="addToCart('${doc.id}', '${p.name}', ${p.price})">Add to Cart</button>
    </div>`;
  });
  productList.innerHTML = html;
}
loadProducts();

// Add to cart
window.addToCart = function(id, name, price) {
  cart.push({ id, name, price });
  renderCart();
}

// Render cart
function renderCart() {
  let html = "";
  cart.forEach(item => { html += `<li>${item.name} - ৳${item.price}</li>` });
  cartItems.innerHTML = html;
}

// Show checkout form
document.getElementById("checkout-btn").onclick = () => {
  checkoutForm.classList.remove("hidden");
}

// Submit order
document.getElementById("submit-order").onclick = async () => {
  const name = document.getElementById("customer-name").value;
  const phone = document.getElementById("customer-phone").value;
  const address = document.getElementById("customer-address").value;

  if(!name || !phone || !address || cart.length === 0) {
    alert("Please fill all details and add at least one product.");
    return;
  }

  await addDoc(collection(db, "orders"), {
    name,
    phone,
    address,
    cart,
    date: Timestamp.fromDate(new Date())
  });

  alert("Order Placed Successfully!");
  cart = [];
  renderCart();
  checkoutForm.classList.add("hidden");
  document.getElementById("customer-name").value = "";
  document.getElementById("customer-phone").value = "";
  document.getElementById("customer-address").value = "";
}