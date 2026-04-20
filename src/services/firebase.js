import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Firebase web config — these values are publishable and safe to expose.
const firebaseConfig = {
    apiKey: "AIzaSyBvQw7kwGLz12NiWY2kzqoabNWdcoKsLdY",
    authDomain: "know-your-constitution.firebaseapp.com",
    projectId: "know-your-constitution",
    storageBucket: "know-your-constitution.firebasestorage.app",
    messagingSenderId: "518490723514",
    appId: "1:518490723514:web:80aec0182a39f63ccc5e83",
};
export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
