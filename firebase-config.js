// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqPTeA48ORFC0Yn5VdJmUi89TiEV3ObnM",
  authDomain: "fcfs-queue.firebaseapp.com",
  projectId: "fcfs-queue",
  storageBucket: "fcfs-queue.firebasestorage.app",
  messagingSenderId: "586107508737",
  appId: "1:586107508737:web:34ad255b13a5684c1cc800"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
