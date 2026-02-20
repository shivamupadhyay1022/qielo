import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCPEn5Gy7enOXPWGVdDW_1QlnHw4WOuq1c",
  authDomain: "sci-jira.firebaseapp.com",
  databaseURL: "https://sci-jira-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "sci-jira",
  storageBucket: "sci-jira.firebasestorage.app",
  messagingSenderId: "529424417025",
  appId: "1:529424417025:web:b326430d94bbe5a0519b00",
  measurementId: "G-GYSKJ4N9BS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
