// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getReactNativePersistence } from "firebase/auth/react-native";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDfHFUFRok0Mo1-QPCSboyUETzQQhdE2z0",
  authDomain: "dm-22-23-project-vet.firebaseapp.com",
  projectId: "dm-22-23-project-vet",
  storageBucket: "dm-22-23-project-vet.appspot.com",
  messagingSenderId: "874951817749",
  appId: "1:874951817749:web:0250704ce8881443442c1c",
};

// Initialize Firebaseexport
export const app = initializeApp(firebaseConfig);
const storage = getReactNativePersistence(ReactNativeAsyncStorage);
export const auth = initializeAuth(app, {
  persistence: storage,
});
export const db = getFirestore(app);
