# Project Document: Aethon Core (TheSCI Internal SaaS Engine)

## 1. Project Overview & Tech Stack
**Goal:** Build a high-performance, mobile-first internal management suite for **SolCielo Innovacion (TheSCI)**.
- **Framework:** React + Vite + TypeScript (TSX)
- **Styling:** Tailwind CSS (Neon-Dark Aesthetic)
- **Animation:** Framer Motion + React Bits
- **Backend:** Firebase Realtime Database + Firebase Auth
- **Notifications:** OneSignal Push

---

## 2. Frontend Identity: "Cyber-Organic"
The UI must feel like a premium, "living" dashboard with high contrast and fluid motion.

### A. Visual Specs
- **Background:** Obsidian (`#020617`) with a 3% radial mesh gradient of Cyan.
- **Glassmorphism:** Use `bg-white/5` + `backdrop-blur-xl` + `border-white/10`.
- **Curves:** Extreme organic edges using `rounded-[2.5rem]` for main cards and `rounded-2xl` for buttons.
- **Neon Accents:** - **Sol (Primary):** Amber-500 (`#F59E0B`) with glow effects.
  - **Cielo (Secondary):** Cyan-500 (`#06B6D4`) with glow effects.

### B. Motion Principles (Framer Motion)
- **Staggered Entrance:** All list items (employees, tasks, logs) must fade in with a staggered delay.
- **Haptic Interaction:** Buttons must scale down to `0.95` on tap and glow on hover.
- **Page Transitions:** Slide-up and fade-out using `AnimatePresence`.



---

## 3. Backend Implementation (Firebase + OneSignal)

### A. Firebase Configuration
```typescript
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCPEn5Gy7enOXPWGVdDW_1QlnHw4WOuq1c",
  authDomain: "sci-jira.firebaseapp.com",
  databaseURL: "[https://sci-jira-default-rtdb.asia-southeast1.firebasedatabase.app](https://sci-jira-default-rtdb.asia-southeast1.firebasedatabase.app)",
  projectId: "sci-jira",
  storageBucket: "sci-jira.firebasestorage.app",
  messagingSenderId: "529424417025",
  appId: "1:529424417025:web:b326430d94bbe5a0519b00",
  measurementId: "G-GYSKJ4N9BS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);