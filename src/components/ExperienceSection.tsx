"use client";

import { Calendar, MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import { CompanyBadge } from "./TechIcons";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-divider py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1220px] gap-6 px-5 sm:px-7 lg:grid-cols-[175px_1fr] lg:items-start">
        {/* Left Sidebar */}
        <Reveal className="pt-1">
          <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent)]">
            / Experience
          </span>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-tight tracking-tight text-[var(--text-primary)]">
            My Journey
          </h2>
          <p className="mt-2.5 text-[12px] leading-[1.65] text-[var(--text-muted)]">
            A 5+ year journey of building products, automating workflows and solving real-world
            problems at scale.
          </p>
        </Reveal>

        {/* Right Timeline */}
        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[5px] w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent-bright)]/50 to-transparent sm:left-[7px]"
          />

          <StaggerContainer stagger={0.1} className="space-y-4">
            {experience.map((job) => (
              <StaggerItem key={job.company} hoverLift={false} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  style={
                    job.current
                      ? { backgroundColor: "var(--accent)" }
                      : { backgroundColor: "var(--timeline-node-bg)", borderColor: "var(--accent)" }
                  }
                  className={`absolute top-6 -left-6 h-2.5 w-2.5 rounded-full sm:-left-8 sm:h-3 sm:w-3 ${
                    job.current
                      ? "ring-4 ring-[var(--accent-soft-bg)]"
                      : "border"
                  }`}
                />

                <article className="glass-card rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
                      <CompanyBadge type={job.badge} />
                      <div className="min-w-0">
                        <h3 className="text-[14.5px] font-bold leading-snug text-[var(--text-primary)]">
                          {job.role}
                        </h3>
                        <p className="text-[12px] font-semibold text-[var(--accent-strong)]">
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] font-medium text-[var(--text-muted)] sm:justify-end">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                        {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 pl-1 text-[12px] leading-[1.65] text-[var(--text-secondary)]">
                    {job.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
