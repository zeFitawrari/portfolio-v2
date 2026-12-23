# Melese Tesfa — Personal Portfolio

Modern, fast, accessible personal portfolio built with React, Vite, TypeScript, Tailwind CSS v4, Zustand, and Motion.

## Tech Stack

- **Framework:** React 19 + Vite + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with `@theme` design tokens (Dark default + Light toggle, WCAG AA)
- **State:** Zustand (persisted theme preference, mobile drawer, active section, project filter, modal selection)
- **Animation:** Motion (`motion/react` with `LazyMotion`) + CSS hero entrance (zero `opacity: 0` on LCP)
- **Icons:** `lucide-react` + inline brand SVGs
- **Fonts:** Self-hosted Latin-subset variable WOFF2 (`Space Grotesk` & `Inter`)

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

- `VITE_SITE_URL` — Production domain with no trailing slash (e.g. `https://melese-tesfa.vercel.app`). Used as the single source of truth for Open Graph tags, canonical URL, and `sitemap.xml`.
- `VITE_WEB3FORMS_KEY` — Your Web3Forms access key for the contact form. If omitted, the form automatically falls back to a `mailto:` action.

## Adding Your CV

Place your resume PDF at `public/Melese_Tesfa_CV.pdf`. The **Download CV** button in the Hero section appears automatically once the file is present and stays hidden when missing.

## Scripts

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check, build, generate sitemap/robots, and prerender static HTML
npm run preview  # Preview the production build locally
```

## Deploying to Vercel

1. Import this repository (or set Root Directory to `portfolio-v2` if kept inside a monorepo).
2. Set `VITE_SITE_URL` and `VITE_WEB3FORMS_KEY` in Vercel Project Settings → Environment Variables.
3. Build Command: `npm run build` · Output Directory: `dist`.
