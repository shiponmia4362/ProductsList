// admin.js
import { db, storage } from './firebase.js';
import { collection, getDocs, addDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-storage.js";

const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");
const imageInput = document.getElementById("product-image");
const addBtn = document.getElementById("add-product");
const productList = document.getElementById("admin-product-list");

// Load products
async function loadProducts() {
  const querySnapshot = await getDocs(collection(db, "products"));
  let html = "";
  querySnapshot.forEach(docSnap => {
    const p = docSnap.data();
    html += `<div class="admin-product">
      <img src="${p.image}" width="100">
      <p>${p.name} - ৳${p.price}</p>
      <button onclick="deleteProduct('${docSnap.id}')">Delete</button>
    </div>`;
  });
  productList.innerHTML = html;
}
loadProducts();

// Add product
addBtn.onclick = async () => {
  const name = nameInput.value;
  const price = parseFloat(priceInput.value);
  const file = imageInput.files[0];

  if(!name || !price || !file) {
    alert("All fields are required.");
    return;
  }

  // Upload image to Firebase Storage
  const storageRef = ref(storage, 'products/' + file.name);
  await uploadBytes(storageRef, file);
  const imageUrl = await getDownloadURL(storageRef);

  // Add product to Firestore
  await addDoc(collection(db, "products"), {
    name, price, image: imageUrl
  });

  alert("Product added successfully!");
  nameInput.value = "";
  priceInput.value = "";
  imageInput.value = "";
  loadProducts();
}

// Delete product
window.deleteProduct = async (id) => {
  await deleteDoc(doc(db, "products", id));
  alert("Product deleted!");
  loadProducts();
}