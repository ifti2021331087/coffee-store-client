// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQ-WQUE6EmFT7jxmQso-eSE3vQLnsxpsY",
  authDomain: "coffee-store-47847.firebaseapp.com",
  projectId: "coffee-store-47847",
  storageBucket: "coffee-store-47847.firebasestorage.app",
  messagingSenderId: "127092825527",
  appId: "1:127092825527:web:2b9682082ed1c4d3005c32"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);