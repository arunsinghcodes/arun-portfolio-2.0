export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  icons: string[];
}

export interface ExperienceItem {
  badge: "dazn" | "dg" | "tu";
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  points: string[];
}

export interface ProjectItem {
  number: string;
  title: string;
  badgeType: "dazn" | "ai" | "micro" | "collab";
  status?: string;
  description: string;
  impact: string;
  impactIcon: "zap" | "globe" | "sparkles" | "layers" | "kanban";
  stack: string[];
  highlights: string[];
  link?: string;
  linkLabel?: string;
  github?: string;
  backend?: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "AI & GenAI", href: "#ai" },
  { label: "Engineering", href: "#engineering" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  {
    icon: "zap" as const,
    value: "70%",
    label: "Faster campaign turnaround",
  },
  {
    icon: "trending" as const,
    value: "40%",
    label: "SEO performance improvement",
  },
  {
    icon: "chart" as const,
    value: "20%",
    label: "Sales conversion increase",
  },
  {
    icon: "timer" as const,
    value: "30%",
    label: "Faster engineering delivery",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    summary:
      "React, Next.js, TypeScript, JavaScript, Redux/RTK, TanStack Query, React Hook Form, Zod, Tailwind, shadcn/ui",
    icons: ["react", "nextjs", "typescript", "javascript", "redux", "tailwind"],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "Node.js, Express, NestJS, REST APIs, Micro-frontends",
    icons: ["nodejs", "nestjs", "express", "api"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    summary: "AWS, Docker, Kubernetes, Terraform, CI/CD",
    icons: ["aws", "docker", "kubernetes", "terraform", "cicd"],
  },
  {
    id: "data",
    title: "Data",
    summary: "PostgreSQL, MongoDB, SQL",
    icons: ["postgres", "mongodb", "sql"],
  },
  {
    id: "ai",
    title: "AI & Dev Tools",
    summary:
      "Gemini LLM, OpenAI API, Prompt Engineering, Structured Outputs, Google Antigravity, GitHub Copilot, Cursor",
    icons: ["gemini", "openai", "antigravity", "copilot", "vscode"],
  },
  {
    id: "testing",
    title: "Testing & Tools",
    summary: "Jest, Okta, Git / GitHub",
    icons: ["jest", "okta", "github"],
  },
];

export const experience: ExperienceItem[] = [
  {
    badge: "dazn",
    company: "DAZN",
    role: "Software Engineer — Full Stack",
    period: "Jul 2023 – Present",
    location: "Hyderabad, India",
    current: true,
    points: [
      "Spearheaded the DAZN Offer Automation Portal (React, TypeScript, Node.js) for global promotional campaigns across DAZN Group brands, automating workflows and reducing campaign turnaround time by 70%.",
      "Build and maintain DAZN for Business (B2B) products across ~12 countries, supporting localized content, market-specific user journeys, and products associated with approximately $150M in annual wholesale revenue.",
      "Led the end-to-end revamp of market-tailored landing pages and multiple UI experiences with responsive, mobile-first design, accessibility, SEO, and scalable frontend architecture.",
      "Developed and enhanced user registration and sign-up onboarding (including content pairing), My Account (profile management, subscription & manage-subscription flows, device pairing, user preferences), and end-to-end Pay-Per-View (PPV) workflows, improving sales conversion.",
      "Worked across full-stack frontend and backend services using React.js, Next.js, TypeScript, Node.js, Express.js, GraphQL, SQL, and Microservices.",
    ],
  },
  {
    badge: "dg",
    company: "DataGrokr Analytics Pvt Ltd",
    role: "Software Engineer — Full Stack",
    period: "Aug 2021 – Jun 2023",
    location: "Bengaluru, India",
    current: false,
    points: [
      "Worked as a Full-Stack Developer across two projects, building React.js frontend applications and Node.js backend services with custom database schema design.",
      "Developed greenfield platform features from scratch for a US-based client on AWS Cloud, building scalable serverless API endpoints with AWS Lambda and API Gateway.",
      "Enhanced and maintained an existing production platform by shipping new features, resolving bugs and defects, streamlining CI/CD pipelines, and managing AWS Cloud deployments.",
      "Integrated Okta Identity for authentication and authorization while following Test-Driven Development (TDD) practices to maintain high code quality.",
      "Contributed to the technical hiring process by evaluating technical assignments and conducting candidate interviews.",
    ],
  },
  {
    badge: "tu",
    company: "TestUnity",
    role: "Software Developer Intern — Full Stack",
    period: "Oct 2020 – Aug 2021",
    location: "Bengaluru, India",
    current: false,
    points: [
      "Built frontend features, fixed bugs and defects, and implemented off-page SEO across React.js portals (Client LegalSalah and Admin LegalSalah) with clean, scalable code.",
      "Developed three WordPress websites from scratch (blog.testunity.com, blog.legalsalah.com, and mindekk.com), including migrating a 5-year-old blog database and content to blog.testunity.com.",
      "Built new features and resolved defects on React Native mobile applications for international clients.",
      "Collaborated with senior engineers on component reusability, API consumption, and cross-browser testing.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    number: "01",
    title: "DAZN Offer Automation Portal",
    badgeType: "dazn",
    description:
      "Enterprise-grade portal to configure, validate and deploy promotional campaigns across DAZN Group brands in global markets.",
    impact:
      "70% faster campaign setup and 95%+ reduction in promo configuration & duplicate coupon errors.",
    impactIcon: "zap",
    stack: [
      "React",
      "TS",
      "Vite",
      "TanStack Query",
      "Zod",
      "Tailwind",
      "shadcn/ui",
      "Node.js",
      "NestJS",
      "AWS",
      "CI/CD",
    ],
    highlights: [
      "Dynamic multi-tier forms with conditional logic and market expansion",
      "Multi-stage Stage → UAT → Production deployment workflows",
      "RBAC, real-time duplicate validation, request cloning and audit-backed skip logic",
      "Dashboard lifecycle filters and bulk Excel export",
    ],
    link: "https://offer-portal.fe.indazn.com",
    linkLabel: "Open portal",
  },
  {
    number: "02",
    title: "DAZN for Business",
    badgeType: "dazn",
    description:
      "Production B2B commercial web portal serving commercial venues (bars, restaurants, betting shops) across 10+ international markets with subscription and payment workflows.",
    impact: "10+ international markets with subscription and payment workflows.",
    impactIcon: "globe",
    stack: ["React", "TypeScript", "Node.js", "NestJS", "SCSS", "AWS"],
    highlights: [
      "Landing pages, My Account, Sign Up and Sign In experiences",
      "PPV purchases, subscription management and device activation",
      "Backend REST APIs for business logic, payments and subscriptions",
      "Reusable components, localization, accessibility and responsive UX",
    ],
    link: "https://business.dazn.com",
    linkLabel: "Visit DAZN for Business",
  },
  {
    number: "03",
    title: "L'Oréal Claims Intelligence Engine",
    badgeType: "ai",
    status: "Independent POC",
    description:
      "AI-powered platform to assess cosmetic marketing claims against scientific evidence with structured verdicts, confidence scores, evidence limitations and human-in-the-loop review.",
    impact: "Structured verdicts: JUSTIFIED / NOT_JUSTIFIED / INCONCLUSIVE.",
    impactIcon: "sparkles",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Gemini API",
      "Docker",
    ],
    highlights: [
      "Claim submission, assessment, search, filtering and history",
      "Structured AI assessments with confidence, reasoning and evidence limitations",
      "Persisted evidence snapshots, results and model metadata",
      "Human-in-the-loop review: AI output remains decision support",
    ],
    link: "https://github.com/arunsinghcodes/loreal-claims-intelligence-engine",
    linkLabel: "GitHub repository",
    github: "https://github.com/arunsinghcodes/loreal-claims-intelligence-engine",
  },
  {
    number: "04",
    title: "E-Commerce Microservices Platform",
    badgeType: "micro",
    status: "In progress",
    description:
      "TurboRepo monorepo exploring service-oriented backend architecture, shared packages and the foundations for event-driven e-commerce workflows.",
    impact: "User Service v1 documented; additional services are on the project roadmap.",
    impactIcon: "layers",
    stack: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Zod",
      "Winston",
      "Docker",
      "TurboRepo",
    ],
    highlights: [
      "User registration, login, refresh tokens and logout",
      "JWT authentication and role-based access control",
      "Clean Architecture, repository and service layers",
      "Product, inventory, cart, order, payment, notification and platform infrastructure are roadmap items",
    ],
    link: "https://github.com/arunsinghcodes/ecommerce-microservices-platform",
    linkLabel: "GitHub repository",
    github: "https://github.com/arunsinghcodes/ecommerce-microservices-platform",
  },
  {
    number: "05",
    title: "CollabTrack",
    badgeType: "collab",
    status: "Full-stack product",
    description:
      "Jira-inspired collaborative project and task management platform built end to end with separate Next.js frontend and Node.js backend repositories.",
    impact: "Project, task, subtask, team and three-tier role management.",
    impactIcon: "kanban",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Zustand",
      "TanStack Query",
      "Node.js",
      "REST APIs",
      "JWT",
    ],
    highlights: [
      "Frontend built with Next.js App Router and modern client/server state patterns",
      "Backend REST API for projects, tasks, subtasks and team collaboration",
      "Email verification, password recovery and JWT authentication",
      "Three-tier role model: Admin, Project Admin and Member",
    ],
    link: "https://collabtrack-frontend.vercel.app",
    linkLabel: "Live application",
    github: "https://github.com/arunsinghcodes/collabtrack-frontend",
    backend: "https://github.com/arunsinghcodes/collabtrack-backend",
  },
];

export const aiCapabilities = [
  {
    icon: "brain" as const,
    title: "LLM-powered claims assessment",
    text: "Used Gemini to evaluate marketing claims with scientific evidence.",
  },
  {
    icon: "layers" as const,
    title: "Structured AI outputs",
    text: "Validated and parsed LLM responses with Zod for reliability.",
  },
  {
    icon: "code" as const,
    title: "Prompt engineering & API integration",
    text: "Designed effective prompts and integrated Gemini and OpenAI API.",
  },
  {
    icon: "users" as const,
    title: "Human-in-the-loop review",
    text: "Enabled domain review and validation before final decisions.",
  },
  {
    icon: "zap" as const,
    title: "AI-assisted engineering",
    text: "Used Google Antigravity and Gemini for prototyping, unit test generation and refactoring, contributing to 30% faster delivery.",
  },
];

export const engineeringFocus = [
  { icon: "workflow" as const, title: "Workflow Automation" },
  { icon: "layout" as const, title: "Scalable Frontend Architecture" },
  { icon: "network" as const, title: "REST APIs & Microservices" },
  { icon: "cloud" as const, title: "Cloud & CI/CD" },
  { icon: "gauge" as const, title: "Performance & SEO" },
  { icon: "globe" as const, title: "Localization & Accessibility" },
];
