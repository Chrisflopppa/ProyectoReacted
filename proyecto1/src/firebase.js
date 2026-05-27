// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCnOTxqKUrwXRTsp_PFjJLUqObPxQYcm2c",
  authDomain: "regalo-5886b.firebaseapp.com",
  projectId: "regalo-5886b",
  storageBucket: "regalo-5886b.firebasestorage.app",
  messagingSenderId: "91340973520",
  appId: "1:91340973520:web:e2fc3233b2caebd6e785d5",
  measurementId: "G-585FZ55T04"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);