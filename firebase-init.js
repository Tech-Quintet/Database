// /js/firebase-init.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAiG_MHmf6kJTOkdrC9vhzJkm1o5QoiXVY",
  authDomain: "demo1-8daf0.firebaseapp.com",
  projectId: "demo1-8daf0",
  storageBucket: "demo1-8daf0.firebasestorage.app",
  messagingSenderId: "22265391242",
  appId: "1:22265391242:web:8b5b3cb5580566f22fe573"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
