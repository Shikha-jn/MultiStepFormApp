// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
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
// export const analytics = getAnalytics(app);
export const db = getFirestore(app);

console.log('DB instance:', db ? 'Connected' : 'Failed');