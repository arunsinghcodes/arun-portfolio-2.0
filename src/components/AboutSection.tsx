"use client";

import Image from "next/image";
import { BriefcaseBusiness, Clock, LineChart, MapPin, TrendingUp, Zap } from "lucide-react";
import { heroStats } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function StatIcon({ type }: { type: (typeof heroStats)[number]["icon"] }) {
  const cls = "h-5 w-5 text-purple-400";
  if (type === "zap") return <Zap className={cls} />;
  if (type === "trending") return <TrendingUp className={cls} />;
  if (type === "chart") return <LineChart className={cls} />;
  return <Clock className={cls} />;
}

export default function AboutSection({ hasProfilePhoto }: { hasProfilePhoto: boolean }) {
  return (
    <section id="about" className="section-divider border-b border-white/[0.07] py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1220px] items-center gap-8 px-5 sm:px-7 lg:grid-cols-[240px_1fr_320px] lg:gap-8">
        {/* Profile Photo Frame (Neo-Glass Bezel + Unoptimized Crisp Resolution) */}
        <Reveal>
          <div className="glass-card group relative mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl p-1.5 lg:mx-0">
            {hasProfilePhoto ? (
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-xl">
                <Image
                  src="/profile.jpg"
                  alt="Arun Kumar Singh"
                  fill
                  unoptimized
                  priority
                  className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070811]/35 via-transparent to-purple-400/10"
                />
              </div>
            ) : (
              <div className="relative flex aspect-[5/4] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#1d1936] via-[#121426] to-[#0a0c18] p-4">
                <div
                  aria-hidden="true"
                  className="absolute -top-6 h-28 w-28 rounded-full bg-purple-500/25 blur-2xl"
                />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/40 bg-[#181a30]/90 text-2xl font-extrabold tracking-tight text-purple-200 shadow-[0_0_25px_rgba(168,85,247,0.3)]">
                  AS
                </div>
                <span className="mt-2.5 font-mono text-[10px] tracking-[0.16em] text-[#9e9ab8]">
                  ARUN KUMAR SINGH
                </span>
              </div>
            )}
          </div>
        </Reveal>

        {/* Bio Column */}
        <Reveal delay={0.08}>
          <div>
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-purple-400">
              / About Me
            </span>
            <h2 className="mt-1.5 text-[23px] font-extrabold leading-[1.2] tracking-[-0.025em] text-white sm:text-[26px]">
              A builder, problem solver and product engineer.
            </h2>
            <p className="mt-3 text-[13px] leading-[1.7] text-[#b4b2c7]">
              I&apos;m Arun Kumar Singh, a Software Engineer at DAZN, passionate about building
              robust, scalable and user-focused solutions. I enjoy working across the stack,
              automating real-world workflows and integrating Generative AI to solve complex
              problems.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] font-medium text-[#d4d0e6]">
              <span className="neo-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1">
                <MapPin className="h-3.5 w-3.5 text-purple-400" />
                Hyderabad, India
              </span>
              <span className="neo-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1">
                <BriefcaseBusiness className="h-3.5 w-3.5 text-purple-400" />
                5+ Years of Professional Experience
              </span>
            </div>
          </div>
        </Reveal>

        {/* 2x2 Neo-Glass Stats Grid */}
        <StaggerContainer className="glass-card grid grid-cols-2 divide-x divide-y divide-white/[0.08] overflow-hidden rounded-2xl">
          {heroStats.map((stat) => (
            <StaggerItem
              key={stat.label}
              hoverLift={false}
              className="flex items-start gap-2.5 p-4 transition-colors hover:bg-purple-500/[0.06]"
            >
              <div className="mt-0.5 shrink-0">
                <StatIcon type={stat.icon} />
              </div>
              <div>
                <div className="text-[22px] font-extrabold leading-none tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-[11px] leading-[1.35] text-[#9e9bb4]">
                  {stat.label}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
