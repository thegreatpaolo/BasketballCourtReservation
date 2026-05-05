// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA1nCz6QoaeyCAFAa2RpFSPpFzzovi9AwI",
  authDomain: "basketballreservation.firebaseapp.com",
  projectId: "basketballreservation",
  storageBucket: "basketballreservation.firebasestorage.app",
  messagingSenderId: "754122781532",
  appId: "1:754122781532:web:af5d32a5bae491cde88799"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
