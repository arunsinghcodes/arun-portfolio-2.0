"use client";

import Image from "next/image";
import { BriefcaseBusiness, Clock, LineChart, MapPin, TrendingUp, Zap } from "lucide-react";
import { heroStats } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function StatIcon({ type }: { type: (typeof heroStats)[number]["icon"] }) {
  const cls = "h-5 w-5 text-[var(--accent)]";
  if (type === "zap") return <Zap className={cls} />;
  if (type === "trending") return <TrendingUp className={cls} />;
  if (type === "chart") return <LineChart className={cls} />;
  return <Clock className={cls} />;
}

export default function AboutSection({ hasProfilePhoto }: { hasProfilePhoto: boolean }) {
  return (
    <section
      id="about"
      style={{ borderColor: "var(--divider)" }}
      className="section-divider border-b py-10 lg:py-12"
    >
      <div className="mx-auto grid max-w-[1220px] items-center gap-8 px-5 sm:px-7 lg:grid-cols-[240px_1fr_320px] lg:gap-8">
        {/* Profile Photo Frame */}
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
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10"
                />
              </div>
            ) : (
              <div className="relative flex aspect-[5/4] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-[var(--accent-soft-bg)] p-4">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--accent-soft-border)] bg-[var(--bg-canvas)] text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  AS
                </div>
                <span className="mt-2.5 font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)]">
                  ARUN KUMAR SINGH
                </span>
              </div>
            )}
          </div>
        </Reveal>

        {/* Bio Column */}
        <Reveal delay={0.08} className="min-w-0">
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent)]">
              / About Me
            </span>
            <h2 className="mt-1.5 text-[23px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[26px]">
              A builder, problem solver and product engineer.
            </h2>
            <p className="mt-3 text-[13px] leading-[1.7] text-[var(--text-secondary)]">
              I&apos;m Arun Kumar Singh, a Software Engineer at DAZN, passionate about building
              robust, scalable and user-focused solutions. I enjoy working across the stack,
              automating real-world workflows and integrating Generative AI to solve complex
              problems.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] font-semibold text-[var(--text-primary)]">
              <span className="neo-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                Hyderabad, India
              </span>
              <span className="neo-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1">
                <BriefcaseBusiness className="h-3.5 w-3.5 text-[var(--accent)]" />
                5+ Years of Professional Experience
              </span>
            </div>
          </div>
        </Reveal>

        {/* 2x2 Neo-Glass Stats Grid */}
        <StaggerContainer className="glass-card grid grid-cols-2 divide-x divide-y divide-[var(--divider)] overflow-hidden rounded-2xl">
          {heroStats.map((stat) => (
            <StaggerItem
              key={stat.label}
              hoverLift={false}
              className="flex items-start gap-2.5 p-4 transition-colors hover:bg-[var(--accent-hover-bg)]"
            >
              <div className="mt-0.5 shrink-0">
                <StatIcon type={stat.icon} />
              </div>
              <div>
                <div className="text-[22px] font-extrabold leading-none tracking-tight text-[var(--text-primary)]">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-[11px] leading-[1.35] text-[var(--text-muted)]">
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
