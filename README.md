# Harpreet Singh — Personal Portfolio

> **Engineering Dossier** — A dark, technical, editorial portfolio engineered for Harpreet Singh (Software Engineer · Java · Spring Boot · AI · Web).

Designed and built from scratch under the principles of **editorial confidence**, **developer clarity**, and **honest engineering storytelling**.

---

## 🛠 Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite
- **Styling**: Tailwind CSS + Custom Design Tokens (CSS Variables)
- **Typography**: Self-hosted Geist & Geist Mono
- **Interface Icons**: Lucide React + Handcrafted Authentic SVG Tech Logos
- **Architecture**: Data-driven components with zero hard-coded copy

---

## 📋 Primary Section Structure

The site strictly features **exactly 8 primary sections** in sequence:

1. **`Hero`**: Asymmetric typographic identity, system telemetry, and primary actions.
2. **`About`**: Engineering philosophy, core objectives, and resume access.
3. **`Skills`**: Categorized technology icon rows with accessible, keyboard & touch-friendly tooltips (no generic card grid).
4. **`Projects`**: Editorial case-study dossiers for **LeetBoard** and **Student Management System** with verifiable architectural system sketches.
5. **`Education`**: Compact ledger containing BCA (Netaji Subhas University), Class 12, and Class 10 academic records.
6. **`Experience`**: Factual work history from Full Stack Developer Internship at Tata Steel Ltd.
7. **`Contact`**: Form with honest state machine (`idle`, `submitting`, `success`, `unconfigured`, `error`) and direct email clipboard fallback.
8. **`Footer`**: Typographic closing signature, external network coordinates, and Back-to-Top trigger.

*Note: The Navbar is persistent navigation and is not counted as a primary section.*

---

## 🚀 Local Setup & Development

### 1. Prerequisites
- Node.js 18+ (tested on Node v22.18.0)
- npm or pnpm

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 📦 Build for Production

To create an optimized, type-checked production bundle:

```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📄 Resume Placement

The portfolio uses a single source of truth for the resume path configured in `src/data/site.ts`:

- Place your official PDF resume at:
  ```text
  public/resume/Harpreet-Singh-Resume.pdf
  ```
- Any links from the **Navbar**, **Hero**, **About**, or **Mobile Menu** automatically route to this file.
- If the file is absent during development, the site still builds safely.

---

## 📬 Contact Endpoint Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Configure `VITE_CONTACT_ENDPOINT` with your form handler (such as Formspree, Formkeep, or a custom Spring Boot REST endpoint):
   ```env
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
   ```
3. **Functional Honesty**: If left blank or unset, the contact form will honestly inform the visitor that the endpoint is unconfigured and provide a one-click mailto trigger to `harpreetsinghbassan0307@gmail.com`. It will never display false success messages.

---

## 🌐 Deployment Instructions

### Deploy to Vercel
1. Push this repository to GitHub: `git push origin main`.
2. Connect your GitHub repository in the [Vercel Dashboard](https://vercel.com).
3. Set Framework Preset to **Vite**.
4. (Optional) In Project Settings > Environment Variables, add `VITE_CONTACT_ENDPOINT`.
5. Deploy!

### Deploy to Render
1. Create a new **Static Site** on [Render](https://render.com).
2. Set Build Command: `npm run build`.
3. Set Publish Directory: `dist`.
4. Deploy!

---

## ♿ Accessibility & Performance Guarantees

- **Accessibility**: Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), full keyboard navigation with visible focus indicators, screen-reader labels (`aria-label`, `aria-describedby`), focus-trapped mobile drawer with `Escape` key listener.
- **Motion**: Strictly respects `prefers-reduced-motion` to disable non-essential animations.
- **Lightweight**: Zero heavy runtime animation or 3D libraries (no Three.js, GSAP, or Framer Motion). Clean, high-velocity performance.
