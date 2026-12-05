"use client";

import { motion } from "motion/react";
import { ArrowRight, Cloud, Cpu, Download, Laptop } from "lucide-react";
import { TechLogo } from "./TechIcons";
import { FloatingBadge } from "./MotionPrimitives";

const bannerStackStrip = [
  { label: "React / Next.js", icon: "react" },
  { label: "Node.js / NestJS", icon: "nodejs" },
  { label: "Postgres / MongoDB", icon: "postgres" },
  { label: "AWS / Cloud", icon: "aws" },
  { label: "AI / LLMs", icon: "gemini" },
];

const mobileTiles = [
  { key: "js", label: "JS", bg: "bg-[#F7DF1E] text-[#1f1916]", textOnly: "JS" },
  { key: "ts", label: "TS", bg: "bg-[#3178C6] text-white", textOnly: "TS" },
  { key: "react", label: "React", bg: "bg-[#fffdf9] border border-white", icon: "react" },
  { key: "nextjs", label: "Next.js", bg: "bg-[#181512]", icon: "nextjs" },
  { key: "nodejs", label: "Node.js", bg: "bg-[#2B3427]", icon: "nodejs" },
  { key: "nestjs", label: "NestJS", bg: "bg-[#fffdf9] border border-white", icon: "nestjs" },
  { key: "docker", label: "Docker", bg: "bg-[#fffdf9] border border-white", icon: "docker" },
  { key: "aws", label: "AWS", bg: "bg-[#fffdf9] border border-white", icon: "aws" },
  { key: "postgres", label: "PostgreSQL", bg: "bg-[#fffdf9] border border-white", icon: "postgres" },
  { key: "kubernetes", label: "Kubernetes", bg: "bg-[#fffdf9] border border-white", icon: "kubernetes" },
  { key: "terraform", label: "Terraform", bg: "bg-[#fffdf9] border border-white", icon: "terraform" },
  { key: "ai", label: "AI / GenAI", bg: "bg-[#fffdf9] border border-white", cpu: true },
];

const heroContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16">
      {/* Delicate golden-sand curve lines matching LinkedIn banner backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full opacity-45 sm:h-40"
      >
        <path
          d="M-40,220 C280,140 520,250 860,185 C1120,135 1300,195 1480,145"
          fill="none"
          stroke="#d4a068"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <path
          d="M-40,245 C320,175 610,270 960,210 C1190,170 1350,215 1480,180"
          fill="none"
          stroke="#d4a068"
          strokeWidth="0.9"
          strokeOpacity="0.28"
        />
      </svg>

      <div className="relative mx-auto grid max-w-[1220px] items-center gap-8 px-4 sm:gap-10 sm:px-7 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6">
        {/* Left Editorial Signature Column */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 min-w-0"
        >
          <motion.div
            variants={heroItemVariants}
            className="neo-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-[#4a3526]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            <span>Software Engineer @ DAZN</span>
          </motion.div>

          <motion.div variants={heroItemVariants} className="relative mt-4 inline-block max-w-full">
            <h1 className="font-script text-[40px] leading-[1.08] font-normal text-[#382315] sm:text-[54px] lg:text-[62px]">
              Arun Kumar Singh
            </h1>
            <svg
              aria-hidden="true"
              viewBox="0 0 180 14"
              className="mt-0.5 ml-[32%] h-2.5 w-28 text-[#d49653] sm:ml-[36%] sm:w-40"
              fill="none"
            >
              <path
                d="M3 9C48 3 122 2 176 7"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeOpacity="0.8"
              />
            </svg>
          </motion.div>

          <motion.p
            variants={heroItemVariants}
            className="mt-2 text-[10.5px] font-bold tracking-[0.16em] text-[#5c4636] uppercase sm:text-[12px] sm:tracking-[0.22em]"
          >
            Software Engineer &nbsp;|&nbsp; Full Stack &nbsp;|&nbsp; System Design
          </motion.p>

          <motion.p
            variants={heroItemVariants}
            className="mt-4 text-[21px] font-extrabold leading-[1.28] tracking-[-0.02em] text-[#2d1e14] sm:text-[26px] lg:text-[29px]"
          >
            Building scalable, reliable and{" "}
            <span className="warm-highlight font-bold italic">AI-powered</span> products.
          </motion.p>

          <motion.p
            variants={heroItemVariants}
            className="mt-3 max-w-[530px] text-[13px] leading-[1.7] text-[#5c4636] sm:text-[14px]"
          >
            Full Stack Engineer with 5+ years of professional experience specializing in React,
            Next.js, TypeScript, Node.js, NestJS and AWS — building enterprise platforms, workflow
            automation and GenAI solutions.
          </motion.p>

          {/* Stack pills */}
          <motion.div
            variants={heroItemVariants}
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {bannerStackStrip.map((item) => (
              <span
                key={item.label}
                className="neo-glass-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-[#3d2a1c]"
              >
                <TechLogo
                  name={item.icon}
                  className={item.icon === "aws" ? "h-4 w-5" : "h-4 w-4"}
                />
                <span>{item.label}</span>
              </span>
            ))}
          </motion.div>

          <motion.div variants={heroItemVariants} className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[12.5px] font-bold sm:px-5 sm:text-[13px]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="neo-glass-pill inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[12.5px] font-semibold text-[#2d1e14] sm:text-[13px]"
            >
              <span>Download Resume</span>
              <Download className="h-3.5 w-3.5 text-[#a4632d]" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Code Editor + 3D App Tiles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full min-w-0 max-w-[550px] flex-col items-center justify-center sm:min-h-[450px] sm:py-14"
        >
          {/* Warm peach aura behind cluster */}
          <div
            aria-hidden="true"
            className="absolute inset-8 rounded-full bg-[#e9b67f]/35 blur-[70px]"
          />

          {/* Subtle golden wire accents (desktop/tablet perimeter) */}
          <div className="absolute top-16 left-2 hidden font-mono text-xl font-bold text-[#c78f54]/75 sm:block">
            &lt;/&gt;
          </div>
          <Cloud className="absolute top-2 right-12 hidden h-9 w-9 stroke-[1.5] text-[#c78f54]/65 sm:block" />
          <Laptop className="absolute right-4 bottom-2 hidden h-8 w-8 stroke-[1.5] text-[#c78f54]/65 sm:block" />

          {/* Clean Mobile Tile Grid (< sm) so nothing clips or covers code */}
          <div className="relative z-20 mb-4 flex w-full flex-wrap items-center justify-center gap-2.5 sm:hidden">
            {mobileTiles.map((tile) => (
              <div
                key={tile.key}
                title={tile.label}
                className={`app-tile-3d flex h-12 w-12 items-center justify-center rounded-xl ${tile.bg}`}
              >
                {tile.textOnly ? (
                  <span className="text-sm font-black">{tile.textOnly}</span>
                ) : tile.cpu ? (
                  <Cpu className="h-5 w-5 text-[#3b2516]" />
                ) : (
                  <TechLogo
                    name={tile.icon!}
                    className={tile.icon === "aws" ? "h-6 w-8" : "h-6 w-6"}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Code Editor Centerpiece */}
          <div className="relative z-20 w-full max-w-[400px] rounded-2xl border border-[#5c3d24]/30 bg-[#1b1714]/95 p-3.5 shadow-[0_24px_55px_-14px_rgba(45,30,20,0.45)] backdrop-blur-md sm:w-[82%] sm:max-w-[395px]">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f7e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd4a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#38e59c]" />
              </div>
              <span className="font-mono text-[10px] text-[#d6c9bc]">portfolio.tsx</span>
              <span className="w-6" />
            </div>
            <pre className="mt-2.5 overflow-x-auto font-mono text-[9.5px] leading-[1.68] text-[#ede6de] sm:text-[10px]">
              <code>
                <span className="text-amber-300">const</span>{" "}
                <span className="text-sky-300">arun</span> = {"{\n"}
                {"  "}role: <span className="text-emerald-300">&quot;Full Stack Engineer&quot;</span>,
                {"\n  "}stack: [<span className="text-amber-200">&quot;TS&quot;</span>,{" "}
                <span className="text-amber-200">&quot;React&quot;</span>,{" "}
                <span className="text-amber-200">&quot;Next.js&quot;</span>,{" "}
                <span className="text-amber-200">&quot;Node.js&quot;</span>,{" "}
                <span className="text-amber-200">&quot;NestJS&quot;</span>],{"\n  "}
                database: [<span className="text-cyan-200">&quot;PostgreSQL&quot;</span>,{" "}
                <span className="text-cyan-200">&quot;MongoDB&quot;</span>,{" "}
                <span className="text-cyan-200">&quot;Prisma&quot;</span>],{"\n  "}
                architecture: [<span className="text-purple-300">&quot;System Design&quot;</span>,{" "}
                <span className="text-purple-300">&quot;Microservices&quot;</span>,{" "}
                <span className="text-purple-300">&quot;GraphQL&quot;</span>],{"\n  "}
                cloud: [<span className="text-sky-200">&quot;AWS&quot;</span>,{" "}
                <span className="text-sky-200">&quot;Docker&quot;</span>,{" "}
                <span className="text-sky-200">&quot;K8s&quot;</span>,{" "}
                <span className="text-sky-200">&quot;Terraform&quot;</span>],{"\n  "}
                ai: [<span className="text-orange-300">&quot;Gemini&quot;</span>,{" "}
                <span className="text-orange-300">&quot;OpenAI&quot;</span>,{" "}
                <span className="text-orange-300">&quot;Structured Outputs&quot;</span>],{"\n  "}
                focus: [<span className="text-emerald-300">&quot;Workflow Automation&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;GenAI Apps&quot;</span>],{"\n  "}
                experience: <span className="text-pink-300">&quot;5+ years&quot;</span>
                {"\n}"}
              </code>
            </pre>
          </div>

          {/* 3D Floating Organic Tiles (some overlapping empty editor corners for layered depth) */}
          <div className="hidden sm:block">
            <FloatingBadge duration={4.4} offset={5} className="absolute top-1 left-6 z-30">
              <div className="app-tile-3d flex h-13 w-13 -rotate-6 items-center justify-center rounded-2xl bg-[#F7DF1E] text-base font-black text-[#1f1916]">
                JS
              </div>
            </FloatingBadge>

            <FloatingBadge duration={4.8} offset={6} delay={0.3} className="absolute top-0 left-[38%] z-30">
              <div className="app-tile-3d flex h-13 w-13 rotate-3 items-center justify-center rounded-2xl bg-[#3178C6] text-base font-black text-white">
                TS
              </div>
            </FloatingBadge>

            {/* Overlapping top-left editor frame */}
            <FloatingBadge duration={4.2} offset={5} delay={0.6} className="absolute top-14 left-[20%] z-30">
              <div className="app-tile-3d flex h-14 w-14 -rotate-3 items-center justify-center rounded-2xl border border-white bg-[#fffdf9]">
                <TechLogo name="react" className="h-8 w-8" />
              </div>
            </FloatingBadge>

            {/* Overlapping top-right editor header corner */}
            <FloatingBadge duration={5.1} offset={6} delay={0.2} className="absolute top-14 right-14 z-30">
              <div className="app-tile-3d flex h-13 w-13 rotate-6 items-center justify-center rounded-2xl bg-[#181512]">
                <TechLogo name="nextjs" className="h-7 w-7" />
              </div>
            </FloatingBadge>

            <FloatingBadge duration={4.5} offset={5} delay={0.5} className="absolute top-[28%] left-2 z-30">
              <div className="app-tile-3d flex h-13 w-13 -rotate-6 items-center justify-center rounded-2xl bg-[#2B3427]">
                <TechLogo name="nodejs" className="h-7 w-7" />
              </div>
            </FloatingBadge>

            <FloatingBadge duration={4.9} offset={6} delay={0.4} className="absolute top-[30%] right-1 z-30">
              <div className="app-tile-3d flex h-14 w-14 rotate-3 flex-col items-center justify-center rounded-2xl border border-white bg-[#fffdf9]">
                <TechLogo name="nestjs" className="h-7 w-7" />
                <span className="mt-0.5 text-[8px] font-bold text-[#3d2a1c]">NestJS</span>
              </div>
            </FloatingBadge>

            {/* Overlapping bottom-left editor corner */}
            <FloatingBadge duration={4.6} offset={5} delay={0.7} className="absolute bottom-16 left-5 z-30">
              <div className="app-tile-3d flex h-14 w-14 -rotate-3 flex-col items-center justify-center rounded-2xl border border-white bg-[#fffdf9] px-1">
                <Cpu className="h-5 w-5 text-[#3b2516]" />
                <span className="mt-1 text-[7.5px] font-bold text-[#3d2a1c]">AI / GenAI</span>
              </div>
            </FloatingBadge>

            {/* Overlapping bottom-right empty editor space */}
            <FloatingBadge duration={5.2} offset={6} delay={0.3} className="absolute right-7 bottom-24 z-30">
              <div className="app-tile-3d flex h-14 w-14 -rotate-6 flex-col items-center justify-center rounded-2xl border border-white bg-[#fffdf9]">
                <TechLogo name="docker" className="h-6 w-7" />
                <span className="mt-0.5 text-[8px] font-bold text-[#3d2a1c]">Docker</span>
              </div>
            </FloatingBadge>

            <FloatingBadge duration={4.3} offset={5} delay={0.8} className="absolute bottom-4 left-12 z-30">
              <div className="app-tile-3d flex h-13 w-15 rotate-2 items-center justify-center rounded-2xl border border-white bg-[#fffdf9] px-2">
                <TechLogo name="aws" className="h-7 w-9" />
              </div>
            </FloatingBadge>

            <FloatingBadge duration={4.7} offset={5} delay={0.5} className="absolute bottom-1 left-[31%] z-30">
              <div className="app-tile-3d flex h-14 w-15 -rotate-3 flex-col items-center justify-center rounded-2xl border border-white bg-[#fffdf9]">
                <TechLogo name="postgres" className="h-6 w-6" />
                <span className="text-[7px] font-bold text-[#3d2a1c]">PostgreSQL</span>
              </div>
            </FloatingBadge>

            <FloatingBadge duration={4.8} offset={5} delay={0.9} className="absolute bottom-5 left-[49%] z-30">
              <div className="app-tile-3d flex h-14 w-14 rotate-3 flex-col items-center justify-center rounded-2xl border border-white bg-[#fffdf9]">
                <TechLogo name="mongodb" className="h-6 w-6" />
                <span className="text-[7px] font-bold text-[#3d2a1c]">MongoDB</span>
              </div>
            </FloatingBadge>

            <FloatingBadge duration={5.0} offset={6} delay={0.2} className="absolute right-[22%] bottom-2 z-30">
              <div className="app-tile-3d flex h-14 w-15 -rotate-2 flex-col items-center justify-center rounded-2xl border border-white bg-[#fffdf9]">
                <TechLogo name="kubernetes" className="h-6 w-6" />
                <span className="mt-0.5 text-[7px] font-bold text-[#3d2a1c]">Kubernetes</span>
              </div>
            </FloatingBadge>

            <FloatingBadge duration={4.4} offset={5} delay={0.6} className="absolute right-2 bottom-2 z-30">
              <div className="app-tile-3d flex h-14 w-14 rotate-6 flex-col items-center justify-center rounded-2xl border border-white bg-[#fffdf9]">
                <TechLogo name="terraform" className="h-6 w-6" />
                <span className="mt-0.5 text-[7px] font-bold text-[#3d2a1c]">Terraform</span>
              </div>
            </FloatingBadge>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
