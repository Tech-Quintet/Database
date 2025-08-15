// js/auth-guard.js
import { auth } from "./firebase-init.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Check if user is logged in
onAuthStateChanged(auth, (user) => {
  if (!user) {
    // Not logged in → redirect to login
    window.location.replace("login.html");
  } else {
    // Show logged-in user's email
    document.getElementById("user-email").textContent = user.email;
  }
});

// Logout on button click
document.getElementById("logout").addEventListener("click", () => {
  signOut(auth);
});
