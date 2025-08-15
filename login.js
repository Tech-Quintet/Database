
  import { auth } from "./firebase-init.js";
  import { signInWithEmailAndPassword } from
    "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    // const email    = e.target["email"].value.trim();
    // const password = e.target["password"].value.trim();
    const email    = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();


    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = "dashboard.html";
    } catch (err) {
      document.getElementById("login-error").textContent = err.message;
    }
  });

