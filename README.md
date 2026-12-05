# Arun Kumar Singh — Portfolio 2.0

A responsive, dual-theme (**Warm Editorial Light** & **Warm Espresso Dark**) single-page portfolio featuring neo-glass surfaces, 3D floating tech tiles, and smooth Motion animations. Built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Motion, and Lucide icons.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 & CSS Custom Properties
- **Animations:** Motion (`motion/react`)
- **Icons & Typography:** Lucide React, `Manrope`, `JetBrains Mono`, and `Satisfy` (`next/font/google`)

## Key Features & Architecture

- **Dual Warm Theme System:** Switch between **Warm Editorial Light** (`#FAF4EC` champagne-ivory) and **Warm Espresso Dark** (`#14100D` roasted espresso) via the navbar toggle, persisted in `localStorage` with a pre-paint script in `src/app/layout.tsx` to prevent theme flash.
- **Modular Sections (`src/components/`):**
  - `Navbar.tsx` — Sticky frosted header, scroll-tracked active underline, Light/Dark theme toggle, resume download link, and mobile drawer.
  - `HeroSection.tsx` — Signature introduction, stack pills, `portfolio.tsx` code snippet, perimeter 3D floating app tiles on desktop/tablet, and responsive tile grid on mobile.
  - `AboutSection.tsx` — Profile portrait (`public/profile.jpg` with `AS` initials fallback), bio, and 2×2 impact metrics grid.
  - `TechStackSection.tsx` — Six categorized skill cards with custom adaptive SVG tech logos (`TechIcons.tsx`).
  - `ExperienceSection.tsx` — Vertical timeline for DAZN, DataGrokr Analytics Pvt Ltd, and TestUnity using local SVG logos in `public/logos/`.
  - `ProjectsSection.tsx` — Project cards with stack tags, impact callouts, expandable technical highlights, and live/GitHub links.
  - `AiSection.tsx` — AI & GenAI engineering capabilities showcase.
  - `EngineeringSection.tsx` — Six core engineering focus cards.
  - `EducationAndContact.tsx` — Education strip, Contact CTA, and dynamic-year footer.
  - `MotionPrimitives.tsx` — Shared scroll-reveal, stagger, and floating animations respecting `prefers-reduced-motion`.
- **Centralized Content:** All navigation, stats, skills, experience, projects, AI capabilities, and engineering focus data live in `src/lib/data.ts`.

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

- **Email:** arunsinghsnd@gmail.com
- **LinkedIn:** [linkedin.com/in/arun-singh1999](https://www.linkedin.com/in/arun-singh1999/)
- **GitHub:** [github.com/arunsinghcodes](https://github.com/arunsinghcodes)
