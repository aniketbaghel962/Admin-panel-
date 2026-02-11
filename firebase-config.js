// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQBMcpBO0_5Yd3pBckvGg5xnwnvnqNrrM",
  authDomain: "app-store-86cdd.firebaseapp.com",
  databaseURL: "https://app-store-86cdd-default-rtdb.firebaseio.com",
  projectId: "app-store-86cdd",
  storageBucket: "app-store-86cdd.firebasestorage.app",
  messagingSenderId: "573901412287",
  appId: "1:573901412287:web:cbd8047b413f505f64f30a",
  measurementId: "G-JH6S1WRCN3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };