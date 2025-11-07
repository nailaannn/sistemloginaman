// public/js/auth.js
import { auth } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// Set sesi tetap tersimpan di browser (tanpa top-level await)
(async () => {
  try {
    await setPersistence(auth, browserLocalPersistence);
  } catch (e) {
    console.warn("Set persistence gagal:", e);
  }
})();

// === REGISTER ===
export async function registerWithEmail({ email, password, displayName }) {
  if (!email || !password) throw new Error("Email dan password wajib diisi.");
  if (password.length < 6) throw new Error("Password minimal 6 karakter.");
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  return cred.user;
}

// === LOGIN ===
export async function loginWithEmail({ email, password }) {
  if (!email || !password) throw new Error("Email dan password wajib diisi.");
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

// === LOGOUT ===
export function logout() {
  return signOut(auth);
}

// === Guards/Helpers ===
export function requireAuth(redirectTo = "/login.html") {
  onAuthStateChanged(auth, (user) => {
    if (!user) window.location.replace(redirectTo);
  });
}

export function redirectIfAuthenticated(to = "/dashboard.html") {
  onAuthStateChanged(auth, (user) => {
    if (user) window.location.replace(to);
  });
}

