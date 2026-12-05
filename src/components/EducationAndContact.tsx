"use client";

import { ArrowUpRight, Calendar, GraduationCap, Mail } from "lucide-react";
import { navItems } from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

export default function EducationAndContact() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* Education Strip */}
      <section className="py-4">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-7">
          <Reveal>
            <div className="glass-card grid items-center gap-3 rounded-2xl px-5 py-3.5 sm:grid-cols-[175px_1fr_auto]">
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-purple-400">
                / Education
              </span>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <GraduationCap className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-[13px] font-bold text-white">
                    B.Tech in Computer Science &amp; Engineering
                  </h3>
                  <p className="text-[11.5px] text-[#a5a2bb]">
                    Lovely Professional University (LPU)
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#b4b2c7]">
                <Calendar className="h-3.5 w-3.5 text-purple-400" />
                <span>2017 – 2021</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact CTA with Cosmic Horizon Glow */}
      <section id="contact" className="relative overflow-hidden py-16 text-center lg:py-20">
        {/* Ambient cosmic horizon arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-52 w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[90px]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-70"
        >
          <defs>
            <linearGradient id="footerHorizon" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6d28d9" stopOpacity="0" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6d28d9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,90 Q720,10 1440,90"
            fill="none"
            stroke="url(#footerHorizon)"
            strokeWidth="1.5"
          />
        </svg>

        <Reveal className="relative mx-auto max-w-[700px] px-5 sm:px-7">
          <h2 className="text-[28px] font-extrabold tracking-tight text-white sm:text-[34px]">
            Let&apos;s build something great together.
          </h2>
          <p className="mt-2.5 text-[13.5px] text-[#b4b2c7]">
            Open to exciting opportunities, collaborations and impactful projects.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:arunsinghsnd@gmail.com"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[13px] font-bold text-[#0c0716]"
            >
              <Mail className="h-4 w-4" />
              <span>Get in Touch</span>
            </a>
            <a
              href="https://www.linkedin.com/in/arun-singh1999/"
              target="_blank"
              rel="noreferrer"
              className="neo-glass-pill inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-semibold text-white"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-purple-300" />
            </a>
            <a
              href="https://github.com/arunsinghcodes"
              target="_blank"
              rel="noreferrer"
              className="neo-glass-pill inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-semibold text-white"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-purple-300" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] py-5">
        <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-4 px-5 text-[11.5px] text-[#9c99b2] sm:px-7 lg:flex-row">
          <a href="#home" className="flex items-center gap-1.5 font-bold text-white">
            <span className="font-mono text-purple-400">&lt;/&gt;</span>
            <span>Arun Kumar Singh</span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <span>© {year} Arun Kumar Singh. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
