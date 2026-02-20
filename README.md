# Qielo: TheSCI Enterprise Engine

**Aethon Core** is a high-fidelity, mobile-first, internal SaaS operating system designed for **SolCielo Innovacion (TheSCI)**. This project follows a "Cyber-Organic" design philosophy: blending high-contrast neon aesthetics with fluid, weighted motion.

---

## 🛠️ Global Tech Stack
- **Frontend:** React + Vite + TypeScript (TSX)
- **Styling:** Tailwind CSS (Neon-Dark Theme)
- **Animation:** Framer Motion + React Bits
- **Backend:** Firebase Realtime Database + Auth + OneSignal
- **UX Strategy:** Mobile-First (Bottom Dock Navigation)

---

## 📂 Instruction Directory
This project is modular. AI agents should reference the following files for specific implementation details:

### 1. [frontend.md](./frontend.md) - The Visual Engine
- **Focus:** UI/UX Identity, Design Tokens, and Animation Principles.
- **Key Features:** Glassmorphism, Neon Glow effects, Curvy Edges (`rounded-[2.5rem]`), and Framer Motion interaction logic.
- **Constraint:** All components must be **Mobile-First**.

### 2. [backend.md](./backend.md) - The Data Infrastructure
- **Focus:** Firebase & OneSignal Integration.
- **Key Features:** Authentication Flow, Realtime Database (RTDB) Schemas, Security Rules, and Push Notification logic.
- **Config:** Use the provided SCI-Jira Firebase Credentials.

### 3. [hrms.md](./hrms.md) - Human Resource Management
- **Focus:** 15 Pillars of Enterprise HR.
- **Key Features:** Core HR (Master DB), Talent Acquisition (ATS), Attendance (Geo-fencing), Payroll Engine, and Performance (OKRs).

### 4. [ppm.md](./ppm.md) - Project & Portfolio Management
- **Focus:** Internal Project Delivery & Resource Allocation.
- **Key Features:** Kanban Boards, Gantt Charts (Framer Motion), Sprint Planning, and Time-tracking for SaaS development.

### 5. [crm.md](./crm.md) - Customer Relationship Management
- **Focus:** Tenant & Client Management.
- **Key Features:** Lead Pipeline, Subscription/MRR Tracking, Client Health Scores, and B2B Invoicing.

---

## 🚀 AI Deployment Instructions

1. **Initialization:** Start by reading `frontend.md` and `backend.md` to set up the core `App.tsx` shell and Auth providers.
2. **Contextual Awareness:** Before building any feature, refer to the corresponding module file (e.g., `hrms.md`) to ensure all enterprise-grade requirements are met.
3. **Coding Style:** - Always use **TypeScript** interfaces.
   - Use **Tailwind** for layout and **Framer Motion** for state transitions.
   - Maintain a "Cyber-Organic" feel: every action should have a visual reaction (glow, scale, or slide).

---

## 🏛️ System Architecture


---

## 🛠️ Getting Started
1. Install dependencies: `npm install`
2. Initialize Firebase: `firebase init`
3. Start Dev Server: `npm run dev`

**Contact:** Shivam Vishwanaath (Owner, TheSCI)