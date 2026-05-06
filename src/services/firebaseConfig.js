import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDZs0Qn20YitCN_bzl4DE2ACHiID-k-YDM",
  authDomain: "trabalho-ads-f2276.firebaseapp.com",
  projectId: "trabalho-ads-f2276",
  storageBucket: "trabalho-ads-f2276.firebasestorage.app",
  messagingSenderId: "541259108015",
  appId: "1:541259108015:web:64690fcd5c5d65c4248e5a",
  measurementId: "G-2EDDFJNNVT"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);