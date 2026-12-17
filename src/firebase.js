import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZFcS5VebJxmR4LPtOxPof4hIgF6H0OiQ",
  authDomain: "cricket-tournament-fe077.firebaseapp.com",
  projectId: "cricket-tournament-fe077",
  storageBucket: "cricket-tournament-fe077.firebasestorage.app",
  messagingSenderId: "32094482771",
  appId: "1:32094482771:web:b6a278d283f0ef20dbf1a6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
