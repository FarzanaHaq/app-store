import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCLzdCWS7ip7NJeFiPVsSjaEzN1UOeo4sc",
  authDomain: "auth-int-8bd9b.firebaseapp.com",
  projectId: "auth-int-8bd9b",
  storageBucket: "auth-int-8bd9b.firebasestorage.app",
  messagingSenderId: "45895011760",
  appId: "1:45895011760:web:c61fc727c39dd323135a75"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);