"use client";

import { motion } from "motion/react";
import { ArrowRight, Check, Download, Sparkles } from "lucide-react";
import { TechLogo } from "./TechIcons";
import { FloatingBadge } from "./MotionPrimitives";

const heroBadges = [
  { label: "React / TypeScript", icon: "react" },
  { label: "Node.js / NestJS", icon: "nodejs" },
  { label: "AWS / Cloud", icon: "aws" },
  { label: "AI / LLMs", icon: "gemini" },
];

const aiActions = ["Generate code", "Write tests", "Refactor", "Explain"];

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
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
    <section id="home" className="relative overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-16">
      {/* Subtle cosmic ridge & ambient horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-purple-900/25 via-indigo-950/15 to-transparent"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-60"
      >
        <defs>
          <linearGradient id="heroHorizon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4c1d95" stopOpacity="0" />
            <stop offset="35%" stopColor="#9333ea" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#6366f1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#4c1d95" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,128 C260,115 430,88 700,110 C980,132 1200,90 1440,116 L1440,160 L0,160 Z"
          fill="#070811"
        />
        <path
          d="M0,128 C260,115 430,88 700,110 C980,132 1200,90 1440,116"
          fill="none"
          stroke="url(#heroHorizon)"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative mx-auto grid max-w-[1220px] items-center gap-10 px-5 sm:px-7 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8">
        {/* Left copy column */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10"
        >
          <motion.div
            variants={heroItemVariants}
            className="neo-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#eae6f8]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span>Software Engineer @ DAZN</span>
          </motion.div>

          <motion.h1
            variants={heroItemVariants}
            className="mt-4 text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[46px] lg:text-[54px]"
          >
            Arun Kumar Singh
          </motion.h1>

          <motion.p
            variants={heroItemVariants}
            className="mt-2.5 text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[#f3f0ff] sm:text-[26px] lg:text-[30px]"
          >
            Building scalable products,
            <br />
            workflows &amp; <span className="gradient-text">digital experiences.</span>
          </motion.p>

          <motion.p
            variants={heroItemVariants}
            className="mt-4 max-w-[530px] text-[13.5px] leading-[1.7] text-[#b4b2c7] sm:text-[14px]"
          >
            Full Stack Engineer with 5+ years of professional experience, specializing in React
            and TypeScript, with backend expertise in Node.js, NestJS and AWS. Building enterprise
            applications, workflow automation and GenAI-powered solutions.
          </motion.p>

          <motion.div variants={heroItemVariants} className="mt-5 flex flex-wrap items-center gap-2">
            {heroBadges.map((badge) => (
              <span
                key={badge.label}
                className="neo-glass-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-[#e4e0f5]"
              >
                <TechLogo
                  name={badge.icon}
                  className={badge.icon === "aws" ? "h-4 w-5" : "h-4 w-4"}
                />
                <span>{badge.label}</span>
              </span>
            ))}
          </motion.div>

          <motion.div variants={heroItemVariants} className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[13px] font-bold text-[#0c0716]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 stroke-[2.3]" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="neo-glass-pill inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[13px] font-semibold text-white"
            >
              <span>Download Resume</span>
              <Download className="h-3.5 w-3.5 text-purple-300" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right 3D laptop + neo-glass floating elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-[540px] items-center justify-center py-4"
        >
          {/* Ambient glow behind laptop */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-6 bottom-6 rounded-full bg-purple-600/30 blur-[80px]"
          />

          {/* Floating </> neo-glass chip */}
          <FloatingBadge
            duration={4.2}
            offset={7}
            className="absolute top-1/2 left-0 z-20 -translate-y-8 sm:-left-3"
          >
            <div className="neo-glass-panel rounded-xl px-3.5 py-2.5 font-mono text-[13px] font-bold text-purple-200 shadow-[0_0_28px_rgba(168,85,247,0.4)]">
              &lt;/&gt;
            </div>
          </FloatingBadge>

          {/* 3D Laptop assembly */}
          <div className="relative w-[88%] max-w-[440px]">
            {/* Laptop Lid / Screen */}
            <div className="laptop-screen-tilt relative rounded-t-2xl border border-purple-300/55 bg-gradient-to-b from-[#1e2038] to-[#0b0d19] p-2.5 shadow-[0_0_40px_rgba(168,85,247,0.28),0_24px_70px_rgba(0,0,0,0.7)]">
              <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-slate-500/70" />
              <div className="relative overflow-hidden rounded-lg border border-white/15 bg-[#080a15]/95 shadow-inner">
                {/* Editor top bar */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#121428]/90 px-3 py-2 backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f7e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd4a]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38e59c]" />
                  </div>
                  <span className="font-mono text-[10.5px] text-[#d5d0eb]">portfolio.tsx</span>
                  <span className="w-8" />
                </div>

                {/* Code body */}
                <div className="grid grid-cols-[20px_1fr] gap-3 px-3.5 py-4 font-mono text-[10.5px] leading-[1.8] sm:text-[11.5px]">
                  <div className="select-none text-right text-[#4d4a66]">
                    {Array.from({ length: 13 }, (_, idx) => (
                      <div key={idx + 1}>{idx + 1}</div>
                    ))}
                  </div>
                  <pre className="m-0 overflow-x-auto text-[#e5e2f5]">
                    <code>
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-sky-300">arun</span> = {"{\n"}
                      {"  "}
                      <span className="text-indigo-300">role</span>:{" "}
                      <span className="text-emerald-300">&quot;Full Stack Engineer&quot;</span>,
                      {"\n  "}
                      <span className="text-indigo-300">stack</span>: [
                      <span className="text-amber-300">&quot;JS/TS&quot;</span>,{" "}
                      <span className="text-amber-300">&quot;React&quot;</span>,{" "}
                      <span className="text-amber-300">&quot;Next.js&quot;</span>,{"\n    "}
                      <span className="text-amber-300">&quot;Node.js&quot;</span>,{" "}
                      <span className="text-amber-300">&quot;NestJS&quot;</span>,{" "}
                      <span className="text-amber-300">&quot;AWS&quot;</span>,{"\n    "}
                      <span className="text-amber-300">&quot;AI&quot;</span>],{"\n  "}
                      <span className="text-indigo-300">focus</span>: [
                      <span className="text-emerald-300">&quot;Scalable Products&quot;</span>,
                      {"\n    "}
                      <span className="text-emerald-300">&quot;Workflow Automation&quot;</span>,
                      {"\n    "}
                      <span className="text-emerald-300">&quot;AI / GenAI Applications&quot;</span>,
                      {"\n    "}
                      <span className="text-emerald-300">&quot;Cloud &amp; DevOps&quot;</span>],
                      {"\n  "}
                      <span className="text-indigo-300">experience</span>:{" "}
                      <span className="text-pink-300">&quot;5+ years&quot;</span>
                      {"\n}"}
                    </code>
                  </pre>
                </div>

                {/* Glowing AI badge inside bottom-right of screen */}
                <div className="neo-glass-panel absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-lg font-mono text-[12px] font-bold text-purple-100 shadow-[0_0_24px_rgba(168,85,247,0.5)]">
                  AI
                </div>
              </div>
            </div>

            {/* Laptop Hinge & Keyboard Base */}
            <div className="mx-auto h-2 w-[96%] rounded-b-sm bg-gradient-to-r from-[#262942] via-[#5a548a] to-[#262942]" />
            <div className="laptop-base-tilt mx-auto -mt-0.5 h-10 w-[108%] -translate-x-[3.7%] rounded-b-xl border-x border-b border-purple-400/40 bg-gradient-to-b from-[#2a2c48] to-[#111322] shadow-[0_14px_35px_rgba(139,92,246,0.38)]">
              <div className="mx-auto mt-1.5 h-3 w-[84%] rounded-sm bg-[#0b0d18]/80" />
              <div className="mx-auto mt-1.5 h-2.5 w-16 rounded-sm border border-white/10 bg-white/[0.04]" />
            </div>
          </div>

          {/* Floating AI Assistant neo-glass card */}
          <FloatingBadge
            duration={5}
            offset={8}
            delay={0.6}
            className="absolute top-6 right-0 z-20 sm:-right-2"
          >
            <div className="neo-glass-panel w-[162px] rounded-xl p-3.5 sm:w-[178px]">
              <div className="mb-2.5 flex items-center gap-2 border-b border-white/10 pb-2 text-[11.5px] font-bold text-white">
                <Sparkles className="h-3.5 w-3.5 text-purple-300" />
                <span>AI Assistant</span>
              </div>
              <ul className="space-y-1.5">
                {aiActions.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[11px] font-medium text-[#d8d4ea]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FloatingBadge>
        </motion.div>
      </div>
    </section>
  );
}
