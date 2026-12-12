# Akash K - Serverless Personal Portfolio Website

A modern, purely serverless personal portfolio website designed and developed for **Akash K**, a final-year Computer Science and Engineering student at National Engineering College, Kovilpatti.

---

## 📁 Project Structure

```text
├── public/                 # Static public icons and assets
├── src/
│   ├── assets/             # Portrait and media assets
│   ├── components/         # Reusable UI & interactive showcase components
│   ├── pages/              # Route views (Home, AdminLogin, AdminDashboard)
│   ├── services/           # Client-side persistence services (localStorage)
│   ├── App.jsx             # Root application router & layout
│   ├── index.css           # Global Tailwind CSS & Black & Gold theme utilities
│   └── main.jsx            # React DOM entry point
├── index.html              # HTML entry & SEO metadata
├── package.json            # Scripts & dependencies
├── tailwind.config.js      # Tailwind CSS theme tokens
└── vite.config.js          # Vite configuration
```

---

## 🌟 Visual & Dynamic Features

- **Cinematic Developer Showcase**: Interactive portrait centerpiece with studio spotlighting and staggered technology reveals.
- **Black & Gold Editorial Aesthetics**: Refined obsidian surfaces with selective champagne-gold accents and smooth scrolling transitions.
- **Zero-Server Dynamic Persistence**: Client-side persistence layer utilizing `localStorage` for portfolio projects and contact form submissions—no backend server required.
- **Guarded Admin Control Center**: Protected `/login` and `/admin` routes for managing project cards and viewing visitor messages.

---

## 🚀 Quick Setup & Startup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open your browser at `http://localhost:5173`.

---

## 🔐 Administrative Access

- **Admin Portal**: Click **Portal** in the header navigation or visit `/login`.
- **Default Username**: `admin`
- **Default Password**: `admin123`

---

## ☁️ Zero-Cost Static Deployment

1. Build production assets:
   ```bash
   npm run build
   ```
2. Deploy the generated `dist/` directory directly to **Vercel**, **Netlify**, or **GitHub Pages**.
