import { auth, authReady } from "./firebase.js";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getUserRole } from "./access.js";

const loginView = document.querySelector("#login-view");
const appView = document.querySelector("#app-view");
const loginForm = document.querySelector("#login-form");
const loginButton = document.querySelector("#login-button");
const loginError = document.querySelector("#login-error");
const logoutButton = document.querySelector("#logout-button");
const userRole = document.querySelector("#user-role");
const userEmail = document.querySelector("#user-email");
const connectionStatus = document.querySelector("#connection-status");

function showLoginError(message) {
  loginError.textContent = message;
  loginError.hidden = false;
}

function showSignedOut() {
  loginView.hidden = false;
  appView.hidden = true;
}

function showDashboard(user, role) {
  loginView.hidden = true;
  appView.hidden = false;
  userRole.textContent = role;
  userEmail.textContent = user.email || "Email tidak tersedia";
  connectionStatus.textContent = "Sesi Firebase aktif";
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginError.hidden = true;
  loginButton.disabled = true;
  loginButton.textContent = "Memproses...";

  const email = loginForm.email.value.trim();
  const password = loginForm.password.value;

  try {
    await authReady;
    const credential = await signInWithEmailAndPassword(auth, email, password);
    const role = getUserRole(credential.user);

    if (role === "Tidak memiliki akses") {
      await signOut(auth);
      showLoginError("Akun berhasil dikenali Firebase, tetapi UID ini belum terdaftar sebagai Admin atau Petugas aplikasi.");
    }
  } catch (error) {
    const messages = {
      "auth/invalid-credential": "Email atau kata sandi salah.",
      "auth/invalid-email": "Format email tidak valid.",
      "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi beberapa saat.",
      "auth/network-request-failed": "Koneksi internet bermasalah."
    };
    showLoginError(messages[error.code] || `Login gagal: ${error.message}`);
  } finally {
    loginButton.disabled = false;
    loginButton.textContent = "Masuk";
  }
});

logoutButton.addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (error) {
    alert("Gagal keluar: " + error.message);
  }
});

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    showSignedOut();
    return;
  }

  const role = getUserRole(user);
  if (role === "Tidak memiliki akses") {
    await signOut(auth);
    showSignedOut();
    showLoginError("Akun ini tidak terdaftar sebagai Admin atau Petugas aplikasi.");
    return;
  }
  showDashboard(user, role);
});
