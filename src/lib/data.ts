export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "AI & GenAI", href: "#ai" },
  { label: "Engineering", href: "#engineering" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux / RTK", "TanStack Query", "React Hook Form", "Zod", "Tailwind CSS", "shadcn/ui"] },
  { title: "Backend", items: ["Node.js", "Express.js", "NestJS", "REST APIs", "Micro-frontends", "Workflow automation"] },
  { title: "Cloud & DevOps", items: ["AWS", "Docker", "CI/CD", "Git", "GitHub"] },
  { title: "Data", items: ["PostgreSQL", "MongoDB", "SQL", "Mongoose", "Prisma"] },
  { title: "AI & Developer tools", items: ["Gemini LLM", "OpenAI API", "Prompt engineering", "Structured outputs", "Google Antigravity", "GitHub Copilot", "Cursor"] },
  { title: "Testing & quality", items: ["Jest", "TDD", "Okta", "SEO", "Accessibility", "Localization", "Performance"] },
];

export const experience = [
  {
    company: "DAZN", role: "Software Engineer — Full Stack", period: "Jul 2023 — Present", location: "Hyderabad, India", current: true,
    points: [
      "Spearheaded the DAZN Offer Automation Portal, automating global promotional campaign and coupon workflows across DAZN Group brands; reduced manual turnaround time by 70%.",
      "Own and maintain the DAZN for Business B2B commercial platform serving venues across 10+ markets and contributing to a business supporting $150M in annual revenue.",
      "Delivered localization, accessibility, responsive experiences and region-specific PPV purchase workflows; contributed to a 20% increase in sales conversion.",
      "Improved engineering delivery speed by 30% through AI-assisted development workflows using Google Antigravity and Gemini; also conducted frontend technical interviews."
    ]
  },
  {
    company: "DataGrokr Analytics", role: "Software Engineer — Full Stack", period: "Aug 2021 — Jun 2023", location: "Bengaluru, India", current: false,
    points: [
      "Built a React frontend and Node.js backend platform from scratch using AWS services and custom database schema design.",
      "Integrated Okta Identity Provider for authentication and authorization, and practiced test-driven development.",
      "Worked directly with a US-based client to translate business requirements into scalable solutions and streamline CI/CD pipelines."
    ]
  },
  {
    company: "TestUnity", role: "Software Developer Intern — Full Stack", period: "Oct 2020 — Aug 2021", location: "Bengaluru, India", current: false,
    points: [
      "Built features across React client and admin portals, developed three WordPress sites, and shipped React Native features for international clients.",
      "Collaborated with senior engineers on reusable components, API integration and cross-browser testing."
    ]
  }
];

export const projects = [
  {
    number: "01", title: "DAZN Offer Automation", category: "Enterprise impact", status: "Professional project", featured: true,
    description: "An enterprise-grade offer management portal that helps marketing, operations and product teams configure, validate and deploy promotional campaigns across DAZN Group brands and markets.",
    impact: "70% faster campaign turnaround · 95%+ fewer configuration and duplicate-coupon errors",
    stack: ["React", "TypeScript", "Vite", "TanStack Query", "Zod", "Tailwind", "NestJS", "AWS"],
    highlights: ["Dynamic multi-tier forms with conditional logic and market expansion", "Multi-stage Stage → UAT → Production deployment workflows", "RBAC, real-time duplicate validation, request cloning and audit-backed skip logic", "Dashboard lifecycle filters and bulk Excel export"],
    link: "https://offer-portal.fe.indazn.com", linkLabel: "Open portal", github: "", visual: "offer"
  },
  {
    number: "02", title: "L'Oréal Claims Intelligence", category: "AI engineering", status: "Independent POC", featured: true,
    description: "A full-stack AI-powered platform that evaluates cosmetic marketing claims against scientific study evidence using Google Gemini.",
    impact: "Structured verdicts: JUSTIFIED · NOT_JUSTIFIED · INCONCLUSIVE",
    stack: ["React", "TypeScript", "Vite", "NestJS", "Prisma", "PostgreSQL", "Gemini API", "Docker"],
    highlights: ["Claim submission, assessment, search, filtering and history", "Structured AI assessments with confidence, reasoning and evidence limitations", "Persisted evidence snapshots, results and model metadata", "Human-in-the-loop review: AI output remains decision support"],
    link: "", linkLabel: "Case study", github: "", visual: "ai"
  },
  {
    number: "03", title: "E-Commerce Microservices Platform", category: "Distributed architecture", status: "In progress", featured: false,
    description: "A TurboRepo monorepo exploring service-oriented backend architecture, shared packages and the foundations for event-driven e-commerce workflows.",
    impact: "User Service v1 documented; additional services are on the project roadmap",
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Zod", "Winston", "Docker", "TurboRepo"],
    highlights: ["User registration, login, refresh tokens and logout", "JWT authentication and role-based access control", "Clean Architecture, repository and service layers", "Product, inventory, cart, order, payment, notification and platform infrastructure are roadmap items"],
    link: "https://github.com/arunsinghcodes/ecommerce-microservices-platform", linkLabel: "GitHub repository", github: "https://github.com/arunsinghcodes/ecommerce-microservices-platform", visual: "micro"
  },
  {
    number: "04", title: "CollabTrack", category: "End-to-end full stack", status: "Full-stack product", featured: false,
    description: "A Jira-inspired collaborative project and task management platform, built end to end with separate frontend and backend repositories.",
    impact: "Project, task, subtask, team and role management",
    stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "Zustand", "TanStack Query", "Node.js", "REST APIs", "JWT"],
    highlights: ["Frontend built with Next.js App Router and modern client/server state patterns", "Backend REST API for projects, tasks, subtasks and team collaboration", "Email verification, password recovery and JWT authentication", "Three-tier role model: Admin, Project Admin and Member"],
    link: "https://collabtrack-frontend.vercel.app", linkLabel: "Live application", github: "https://github.com/arunsinghcodes/collabtrack-frontend", backend: "https://github.com/arunsinghcodes/collabtrack-backend", visual: "collab"
  },
  {
    number: "05", title: "DAZN for Business", category: "Production engineering", status: "Professional project", featured: false,
    description: "A production B2B commercial streaming platform serving bars, restaurants and betting venues across more than ten international markets.",
    impact: "10+ international markets · platform supporting $150M annual revenue",
    stack: ["React", "TypeScript", "Node.js", "NestJS", "SCSS", "AWS", "CI/CD"],
    highlights: ["Landing pages, My Account, Sign Up and Sign In experiences", "PPV purchases, subscription management and device activation", "Backend REST APIs for business logic, payments and subscriptions", "Reusable components, localization, accessibility and responsive UX"],
    link: "https://business.dazn.com", linkLabel: "Visit DAZN for Business", github: "", visual: "dazn"
  }
];
