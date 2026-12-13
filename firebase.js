import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBA8Q7UFCPd_2zR8-H3JNhA5G8BT2tKk5c",
  authDomain: "cilok-d6474.firebaseapp.com",
  databaseURL: "https://cilok-d6474-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "cilok-d6474",
  storageBucket: "cilok-d6474.firebasestorage.app",
  messagingSenderId: "874968408533",
  appId: "1:874968408533:web:4693b31cd7e277b2e59d5c"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

// Mempertahankan sesi login di browser pada perangkat yang sama.
export const authReady = setPersistence(auth, browserLocalPersistence);
