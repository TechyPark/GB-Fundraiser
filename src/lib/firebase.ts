import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "gmail-api-378023",
  appId: "1:716875749065:web:ca9f1c7affae2130581f18",
  apiKey: "AIzaSyBw3gw3kiNDciFda4gx2f8zhMqPWH93ATY",
  authDomain: "api-378023.firebaseapp.com",
  storageBucket: "gmail-api-378023.firebasestorage.app",
  messagingSenderId: "716875749065",
  measurementId: ""
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-999fb71b-7d0e-4dcd-b4b2-8e5780c5209b");
export const auth = getAuth(app);
