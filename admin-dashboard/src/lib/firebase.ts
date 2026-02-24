import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "studio-4022559183-48a77",
  appId: "1:357943655935:web:f8394daca0ad5b460abbca",
  apiKey: "AIzaSyD_M7i0JJiPEYTrU3BDeZYwP8zpPKtlRjA",
  authDomain: "studio-4022559183-48a77.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "357943655935"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
