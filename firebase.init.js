import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCTKaw3ULT1ZGQp7peNwyaSW8CwwkxTCyQ",
  authDomain: "agro-connect-app.firebaseapp.com",
  projectId: "agro-connect-app",
  storageBucket: "agro-connect-app.firebasestorage.app",
  messagingSenderId: "1023360165209",
  appId: "1:1023360165209:web:e5a91b8f8cb6aed2c09848"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);