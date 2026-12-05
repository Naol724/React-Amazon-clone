import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDOT-2clmH6MgKt108fUGV0XVb1FXuhPJw",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "clone-b2076.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "clone-b2076",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "clone-b2076.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "510631943790",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:510631943790:web:286258b04d11524efb507f",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account",
});
googleProvider.addScope("email");
googleProvider.addScope("profile");
