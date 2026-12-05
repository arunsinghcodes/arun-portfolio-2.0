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
              <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent)]">
                / Education
              </span>

              <div className="flex items-center gap-3">
                <div
                  style={{
                    backgroundColor: "var(--accent-soft-bg)",
                    borderColor: "var(--accent-soft-border)",
                  }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-[var(--accent-strong)]"
                >
                  <GraduationCap className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-[13px] font-bold text-[var(--text-primary)]">
                    B.Tech in Computer Science &amp; Engineering
                  </h3>
                  <p className="text-[11.5px] text-[var(--text-muted)]">
                    Lovely Professional University (LPU)
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--text-secondary)]">
                <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>2017 – 2021</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact CTA with Adaptive Horizon Glow */}
      <section id="contact" className="relative overflow-hidden py-16 text-center lg:py-20">
        <div
          aria-hidden="true"
          style={{ backgroundColor: "var(--hero-aura)" }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-52 w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-75"
        >
          <defs>
            <linearGradient id="adaptiveFooterHorizon" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--curve-stroke)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--curve-stroke)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,90 Q720,10 1440,90"
            fill="none"
            stroke="url(#adaptiveFooterHorizon)"
            strokeWidth="1.5"
          />
        </svg>

        <Reveal className="relative mx-auto max-w-[700px] px-5 sm:px-7">
          <h2 className="text-[28px] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-[34px]">
            Let&apos;s build something great together.
          </h2>
          <p className="mt-2.5 text-[13.5px] text-[var(--text-secondary)]">
            Open to exciting opportunities, collaborations and impactful projects.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:arunsinghsnd@gmail.com"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[13px] font-bold"
            >
              <Mail className="h-4 w-4" />
              <span>Get in Touch</span>
            </a>
            <a
              href="https://www.linkedin.com/in/arun-singh1999/"
              target="_blank"
              rel="noreferrer"
              className="neo-glass-pill inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
            </a>
            <a
              href="https://github.com/arunsinghcodes"
              target="_blank"
              rel="noreferrer"
              className="neo-glass-pill inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer style={{ borderColor: "var(--divider)" }} className="border-t py-5">
        <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-4 px-5 text-[11.5px] text-[var(--text-muted)] sm:px-7 lg:flex-row">
          <a href="#home" className="flex items-center gap-1.5 font-bold text-[var(--text-primary)]">
            <span className="font-mono text-[var(--accent)]">&lt;/&gt;</span>
            <span>Arun Kumar Singh</span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-[var(--text-primary)]"
              >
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
