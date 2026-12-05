# Arun Kumar Singh — Portfolio 2.0

A responsive, dual-theme (**Warm Editorial Light** & **Warm Espresso Dark**) single-page portfolio featuring neo-glass surfaces, 3D floating tech tiles, and smooth Motion animations. Built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Motion, and Lucide icons.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production & Checks

```bash
npm run lint
npm run build
npm start
```

## Key Features & Architecture

- **Dual Warm Theme System:** Switch between **Warm Editorial Light** (`#FAF4EC` champagne-ivory) and **Warm Espresso Dark** (`#14100D` roasted espresso) via the navbar toggle, persisted in `localStorage` with a pre-paint script in `src/app/layout.tsx` to prevent theme flash.
- **Typography & Styling:** `Manrope`, `JetBrains Mono`, and `Satisfy` loaded via `next/font/google` alongside CSS custom properties and neo-glass utilities in `src/app/globals.css`.
- **Modular Components (`src/components/`):**
  - `Navbar.tsx` — Sticky frosted header, scroll-tracked active underline, theme toggle, and mobile navigation drawer.
  - `HeroSection.tsx` — Signature introduction, stack pills, `portfolio.tsx` code snippet, perimeter 3D floating app tiles on desktop/tablet, and responsive tile grid on mobile.
  - `AboutSection.tsx` — Profile portrait (`public/profile.jpg` with `AS` initials fallback), bio, and 2×2 impact metrics grid.
  - `TechStackSection.tsx` — Six categorized skill cards with custom adaptive SVG tech logos (`TechIcons.tsx`).
  - `ExperienceSection.tsx` — Vertical timeline for DAZN, DataGrokr Analytics Pvt Ltd, and TestUnity using local SVG logos in `public/logos/`.
  - `ProjectsSection.tsx` — Featured project cards with stack tags, impact callouts, and expandable technical highlights.
  - `AiSection.tsx` — AI & GenAI engineering capabilities showcase.
  - `EngineeringSection.tsx` — Six core engineering focus cards.
  - `EducationAndContact.tsx` — Education strip, Contact CTA, and footer.
  - `MotionPrimitives.tsx` — Shared scroll-reveal, stagger, and floating animations respecting `prefers-reduced-motion`.
- **Centralized Content:** All navigation, stats, skills, experience, projects, AI capabilities, and engineering focus data live in `src/lib/data.ts`.

## Featured Projects

1. **DAZN Offer Automation Portal** — Enterprise promotional campaign & coupon workflow platform
2. **DAZN for Business** — Production B2B commercial streaming platform across 12+ international markets
3. **L'Oréal Claims Intelligence Engine** — Independent GenAI POC evaluating cosmetic marketing claims with Gemini
4. **E-Commerce Microservices Platform** — TurboRepo monorepo *(In progress)*
5. **CollabTrack** — End-to-end collaborative project & task management platform

## Before Deployment

- Verify or replace `public/resume/ArunKumarSingh_Resume_FullStack.pdf` before deployment if you want to update the `Download Resume` PDF.
- Replace or update `public/profile.jpg` if you want a different portrait photo (an `AS` monogram fallback renders automatically if removed).
- Verify all public project URLs, GitHub repository links, and contact links.
- Review employer confidentiality requirements before publishing descriptions or metrics of professional work.
- Confirm that all metrics and public-facing details are approved for publication.

## Notes

Project status and descriptions should be kept aligned with the current state of each repository. In particular, mark work in progress clearly and do not describe roadmap items as completed features.
