// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyD4TptJbml_Y0E6tpzKvtWl-caYfm0_T2Y",
  authDomain: "products-3a543.firebaseapp.com",
  projectId: "products-3a543",
  storageBucket: "products-3a543.firebasestorage.app",
  messagingSenderId: "203292167476",
  appId: "1:203292167476:web:a13f7843d2288f4af06961",
  measurementId: "G-5F5N3M105V"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };