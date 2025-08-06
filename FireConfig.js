// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyBHqYsaUIoVpvEDEsJ01e4iIxdF9xUHCMw",
  authDomain: "chatinia-4ac02.firebaseapp.com",
  projectId: "chatinia-4ac02",
  storageBucket: "chatinia-4ac02.firebasestorage.app",
  messagingSenderId: "885486285821",
  appId: "1:885486285821:web:9f9b0ae558655616cd9f94"
};


// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Serviços
const db = getFirestore(app);
const auth = getAuth(app); 

export { db, auth };