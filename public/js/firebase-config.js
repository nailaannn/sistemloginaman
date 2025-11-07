import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBO6EAvr2FmiL6Yzzxksm4JgzZQcl-3fqI",
  authDomain: "sistemloginaman.firebaseapp.com",
  databaseURL: "https://sistemloginaman-default-rtdb.firebaseio.com",
  projectId: "sistemloginaman",
  storageBucket: "sistemloginaman.firebasestorage.app",
  messagingSenderId: "215596197735",
  appId: "1:215596197735:web:cf66a32f36bd8b8b8bf1c2",
  measurementId: "G-394374NXM6"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);