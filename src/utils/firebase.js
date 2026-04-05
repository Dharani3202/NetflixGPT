import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: "netflixgpt-8301e.firebaseapp.com",
  projectId: "netflixgpt-8301e",
  storageBucket: "netflixgpt-8301e.firebasestorage.app",
  messagingSenderId: "865381397490",
  appId: "1:865381397490:web:638d7db93f5b0b5543b16b",
  measurementId: "G-46K93GNSLV"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();