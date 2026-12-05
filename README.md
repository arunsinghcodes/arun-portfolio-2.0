# Arun Kumar Singh — Portfolio 2.0

A responsive, dual-theme (**Warm Editorial Light** and **Warm Espresso Dark**) single-page portfolio featuring neo-glass surfaces, 3D floating tech tiles, and smooth Motion animations. Built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Motion, and Lucide icons.

**Live production site:** [https://arunkumarsingh.netlify.app/](https://arunkumarsingh.netlify.app/)

## Screenshots

<p align="center">
  <img src="public/screenshots/light-theme.png" alt="Portfolio 2.0 — Warm Editorial Light theme" width="49%" />
   <img src="public/screenshots/dark-theme.png" alt="Portfolio 2.0 — Warm Espresso Dark theme" width="49%" />
</p>

<p align="center">
   <em>Warm Editorial Light</em> &nbsp;·&nbsp;  <em>Warm Espresso Dark</em>
</p>

## Tech Stack

- **Framework:** Next.js 16 (App Router) and React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 and CSS custom properties
- **Animations:** Motion (`motion/react`)
- **Icons and typography:** Lucide React, Manrope, JetBrains Mono, and Satisfy (`next/font/google`)

## Key Features & Architecture

- **Dual Warm Theme System:** Switch between **Warm Editorial Light** (`#FAF4EC`, champagne ivory) and **Warm Espresso Dark** (`#14100D`, roasted espresso) using the navbar toggle. The selected theme is persisted in `localStorage`, with a pre-paint script in `src/app/layout.tsx` to prevent theme flash.
- **Modular Sections (`src/components/`):**
  - `Navbar.tsx` — Sticky frosted header, scroll-tracked active underline, light/dark theme toggle, résumé download link, and mobile drawer.
  - `HeroSection.tsx` — Signature introduction, stack pills, `portfolio.tsx` code snippet, perimeter 3D floating app tiles on desktop/tablet, and a responsive tile grid on mobile.
  - `AboutSection.tsx` — Profile portrait (`public/profile.jpg` with `AS` initials fallback), bio, and 2×2 impact metrics grid.
  - `TechStackSection.tsx` — Six categorized skill cards with custom adaptive SVG technology logos (`TechIcons.tsx`).
  - `ExperienceSection.tsx` — Vertical timeline for DAZN, DataGrokr Analytics Pvt Ltd, and TestUnity using local SVG logos in `public/logos/`.
  - `ProjectsSection.tsx` — Project cards with stack tags, impact callouts, expandable technical highlights, and live/GitHub links.
  - `AiSection.tsx` — AI & GenAI engineering capabilities showcase.
  - `EngineeringSection.tsx` — Six core engineering focus cards.
  - `EducationAndContact.tsx` — Education strip, contact CTA, and dynamic-year footer.
  - `MotionPrimitives.tsx` — Shared scroll-reveal, stagger, and floating animations that respect `prefers-reduced-motion`.
- **Centralized Content:** Navigation, stats, skills, experience, projects, AI capabilities, and engineering focus data live in `src/lib/data.ts`.

## Run Locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production & Checks

```bash
npm run lint
npm run build
npm start
```

## Connect

- **Email:** [arunsinghsnd@gmail.com](mailto:arunsinghsnd@gmail.com)
- **LinkedIn:** [linkedin.com/in/arun-singh1999](https://www.linkedin.com/in/arun-singh1999/)
- **GitHub:** [github.com/arunsinghcodes](https://github.com/arunsinghcodes)
