# UI/UX Specification: The "SCI-Core" Frontend Engine

## 1. Core Visual Identity: "Cyber-Organic"
The application must blend the "Sun/Sky" heritage of **SolCielo** with a futuristic, high-performance SaaS aesthetic.

### A. Color Systems (Neon-Dark Architecture)
- **Dark Mode (Default):**
  - **Surface:** Obsidian (`#020617`) with a 3% radial mesh gradient of Cyan.
  - **Cards:** Glassmorphism (`bg-white/5` + `backdrop-blur-xl` + `border-white/10`).
  - **Neon Accents:** - **Sol:** `#F59E0B` (Amber-500) with `drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]`.
    - **Cielo:** `#06B6D4` (Cyan-500) with `drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]`.
- **Light Mode:** Use a "Frosted Glass" aesthetic with soft lavender tints (`#F8FAFC`).

### B. Geometry & Shadows
- **Curviness:** Absolute commitment to `rounded-[2rem]` (32px) for main containers and `rounded-2xl` for buttons/cards.
- **Borders:** Use "Inner Glow" borders using Tailwind's `ring` utility to simulate light hitting the edges.

---

## 2. Motion & Interaction (Framer Motion + React Bits)
Every UI element must be "weighted" and respond to user presence.

### A. Global Motion Principles
- **Page Transitions:** Utilize `AnimatePresence`. Pages should slide up and fade in with a `spring` stiffness of 100.
- **Micro-Interactions:**
  - **Buttons:** `whileHover={{ scale: 1.05, y: -2 }}` and `whileTap={{ scale: 0.95 }}`.
  - **Navigation:** Use a "Layout ID" shared element transition for the active tab indicator (sliding pill effect).

### B. React Bits & Advanced Patterns
- **Animated Text:** Use `GradualSpacing` or `BlurIn` effects for dashboard headings to give a premium feel.
- **Card Hover:** Implement a "Spotlight" effect where a neon radial gradient follows the mouse cursor within a card’s boundaries.
- **Sticky Headers:** Shrink the header on scroll using `useScroll` and `useTransform` to transition height and background opacity.



---

## 3. Technical Stack Configuration (Vite + TSX)

### A. Tailwind CSS Customization
Extend the `tailwind.config.js` to include the specific neon shadows and organic curves:
```typescript
theme: {
  extend: {
    borderRadius: {
      'super': '3rem',
    },
    boxShadow: {
      'neon-sol': '0 0 20px -5px rgba(245, 158, 11, 0.6)',
      'neon-cielo': '0 0 20px -5px rgba(6, 182, 212, 0.6)',
    },
    animation: {
      'float': 'float 6s ease-in-out infinite',
    }
  }
}