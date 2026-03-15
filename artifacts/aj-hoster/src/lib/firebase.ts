import { initializeApp, getApps } from "firebase/app";
import { getDatabase, ref, get, set, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDBXq0B6t40lOCZcD49P5STI4JajvnKqmc",
  authDomain: "for-ajhoster.firebaseapp.com",
  databaseURL: "https://for-ajhoster-default-rtdb.firebaseio.com",
  projectId: "for-ajhoster",
  storageBucket: "for-ajhoster.firebasestorage.app",
  messagingSenderId: "788538220998",
  appId: "1:788538220998:web:b7c61f9ae2e099c3abd2c7",
  measurementId: "G-E3W7TYQB55",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const db = getDatabase(app);

export { ref, get, set, onValue };
