import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAEGL8g1NzT4Vn_pMfOd6I9_Ktvflr4JMU",
  authDomain: "expologinapp-c5e2f.firebaseapp.com",
  projectId: "expologinapp-c5e2f",
  storageBucket: "expologinapp-c5e2f.firebasestorage.app",
  messagingSenderId: "224611259775",
  appId: "1:224611259775:web:324fa7ce6baea89da8b64a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);