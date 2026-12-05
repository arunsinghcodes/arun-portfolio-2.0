"use client";

import { motion } from "motion/react";
import { ArrowRight, Check, Download, Sparkles } from "lucide-react";
import { TechLogo } from "./TechIcons";

const heroBadges = [
  { label: "React / TypeScript", icon: "react" },
  { label: "Node.js / NestJS", icon: "nodejs" },
  { label: "AWS / Cloud", icon: "aws" },
  { label: "AI / LLMs", icon: "gemini" },
];

const aiActions = [
  "Generate code",
  "Write tests",
  "Refactor",
  "Explain",
];

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-16">
      {/* Subtle cosmic ridge & ambient horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-purple-900/20 via-indigo-950/10 to-transparent"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-55"
      >
        <defs>
          <linearGradient id="heroHorizon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4c1d95" stopOpacity="0" />
            <stop offset="35%" stopColor="#9333ea" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#6366f1" stopOpacity="0.4" />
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
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-[#e2dff2] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span>Software Engineer @ DAZN</span>
          </div>

          <h1 className="mt-4 text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[46px] lg:text-[52px]">
            Arun Kumar Singh
          </h1>

          <p className="mt-2.5 text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[#f3f0ff] sm:text-[26px] lg:text-[30px]">
            Building scalable products,
            <br />
            workflows &amp; <span className="gradient-text">digital experiences.</span>
          </p>

          <p className="mt-4 max-w-[530px] text-[13.5px] leading-[1.7] text-[#b4b2c7] sm:text-[14px]">
            Full Stack Engineer with 5+ years of professional experience, specializing in React
            and TypeScript, with backend expertise in Node.js, NestJS and AWS. Building enterprise
            applications, workflow automation and GenAI-powered solutions.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {heroBadges.map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-1.5 rounded-md border border-purple-400/20 bg-[#101222]/85 px-2.5 py-1.5 text-[11px] font-medium text-[#dad6ee]"
              >
                <TechLogo
                  name={badge.icon}
                  className={badge.icon === "aws" ? "h-4 w-5" : "h-4 w-4"}
                />
                <span>{badge.label}</span>
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[13px] font-bold text-white"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.03] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:border-purple-400/60 hover:bg-purple-500/10"
            >
              <span>Download Resume</span>
              <Download className="h-3.5 w-3.5 text-purple-300" />
            </a>
          </div>
        </motion.div>

        {/* Right 3D laptop + AI visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative mx-auto flex w-full max-w-[530px] items-center justify-center py-4"
        >
          {/* Ambient glow behind laptop */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-6 bottom-6 rounded-full bg-purple-600/25 blur-[75px]"
          />

          {/* Floating </> glass chip */}
          <div className="absolute top-1/2 left-0 z-20 -translate-y-8 rounded-xl border border-purple-400/40 bg-[#141529]/90 px-3 py-2.5 font-mono text-[13px] font-bold text-purple-300 shadow-[0_0_28px_rgba(168,85,247,0.35)] backdrop-blur-md sm:-left-3">
            &lt;/&gt;
          </div>

          {/* 3D Laptop assembly */}
          <div className="relative w-[88%] max-w-[430px]">
            {/* Laptop Lid / Screen */}
            <div className="laptop-screen-tilt relative rounded-t-2xl border border-purple-400/45 bg-gradient-to-b from-[#1a1c30] to-[#0b0d19] p-2.5 shadow-[0_20px_70px_rgba(124,58,237,0.35)]">
              <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-slate-500/70" />
              <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#090b16]">
                {/* Editor top bar */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#111324] px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f7e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd4a]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38e59c]" />
                  </div>
                  <span className="font-mono text-[10.5px] text-[#c8c3df]">portfolio.tsx</span>
                  <span className="w-8" />
                </div>

                {/* Code body */}
                <div className="grid grid-cols-[20px_1fr] gap-3 px-3.5 py-4 font-mono text-[10.5px] leading-[1.8] sm:text-[11.5px]">
                  <div className="select-none text-right text-[#4d4a66]">
                    {Array.from({ length: 10 }, (_, idx) => (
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
                      <span className="text-amber-300">&quot;AWS&quot;</span>,{"\n  "}
                      <span className="text-amber-300">&quot;AI&quot;</span>],{"\n  "}
                      <span className="text-indigo-300">focus</span>: [
                      <span className="text-emerald-300">&quot;Scalable Products&quot;</span>,
                      {"\n    "}
                      <span className="text-emerald-300">&quot;Workflow Automation&quot;</span>,
                      {"\n    "}
                      <span className="text-emerald-300">&quot;AI / GenAI Applications&quot;</span>,{"\n  "}
                      <span className="text-emerald-300">&quot;Cloud & DevOps&quot;</span>],{"\n  "}
                      <span className="text-indigo-300">experience</span>:{" "}
                      <span className="text-pink-300">&quot;5+ years&quot;</span>
                      {"\n}"}
                    </code>
                  </pre>
                </div>

                {/* Glowing AI badge inside bottom-right of screen */}
                <div className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-lg border border-purple-400/50 bg-gradient-to-br from-purple-600/35 to-indigo-900/60 font-mono text-[12px] font-bold text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.45)]">
                  AI
                </div>
              </div>
            </div>

            {/* Laptop Hinge & Keyboard Base */}
            <div className="mx-auto h-2 w-[96%] rounded-b-sm bg-gradient-to-r from-[#262942] via-[#3c3a62] to-[#262942]" />
            <div className="laptop-base-tilt mx-auto -mt-0.5 h-10 w-[108%] -translate-x-[3.7%] rounded-b-xl border-x border-b border-purple-400/35 bg-gradient-to-b from-[#252840] to-[#111322] shadow-[0_14px_35px_rgba(139,92,246,0.35)]">
              <div className="mx-auto mt-1.5 h-3 w-[84%] rounded-sm bg-[#0b0d18]/80" />
              <div className="mx-auto mt-1.5 h-2.5 w-16 rounded-sm border border-white/10 bg-white/[0.04]" />
            </div>
          </div>

          {/* Floating AI Assistant glass card */}
          <div className="absolute top-6 right-0 z-20 w-[158px] rounded-xl border border-purple-400/45 bg-[#121428]/90 p-3.5 shadow-[0_14px_40px_rgba(124,58,237,0.35)] backdrop-blur-xl sm:-right-2 sm:w-[172px]">
            <div className="mb-2.5 flex items-center gap-2 text-[11.5px] font-bold text-[#e9d5ff]">
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <span>AI Assistant</span>
            </div>
            <ul className="space-y-1.5">
              {aiActions.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[11px] font-medium text-[#d0cde2]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
