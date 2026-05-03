// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDpcSNW9xAxzmMNxFn-XbXKmc0xtphmPyo",
  authDomain: "multistepform-ee79e.firebaseapp.com",
  projectId: "multistepform-ee79e",
  storageBucket: "multistepform-ee79e.firebasestorage.app",
  messagingSenderId: "609056503084",
  appId: "1:609056503084:web:afd107cafe3774373e2889",
  measurementId: "G-80W1RKCSLL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);