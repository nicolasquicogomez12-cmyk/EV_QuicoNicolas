import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_yoN3J9pG1Y3quoCNiFguU3Cw5ZpiO7c",
  authDomain: "colegio-d43c3.firebaseapp.com",
  projectId: "colegio-d43c3",
  storageBucket: "colegio-d43c3.firebasestorage.app",
  messagingSenderId: "764233869279",
  appId: "1:764233869279:web:2a760f8d198f5e5e05c66a",
  measurementId: "G-VS45GDLHXS"
};

const app=initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);

export { auth, db };

