"use client";

import { ArrowUpRight, ChevronDown, Code2, Github, Globe, Kanban, Layers3, Sparkles, Zap } from "lucide-react";
import { projects, type ProjectItem } from "@/lib/data";
import { CompanyBadge } from "./TechIcons";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function ImpactIcon({ type }: { type: ProjectItem["impactIcon"] }) {
  const cls = "h-4 w-4 shrink-0 text-[var(--accent)] mt-0.5";
  if (type === "zap") return <Zap className={cls} />;
  if (type === "globe") return <Globe className={cls} />;
  if (type === "sparkles") return <Sparkles className={cls} />;
  if (type === "layers") return <Layers3 className={cls} />;
  return <Kanban className={cls} />;
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-divider py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1220px] gap-6 px-5 sm:px-7 lg:grid-cols-[175px_1fr] lg:items-start">
        {/* Left Sidebar */}
        <Reveal className="pt-1">
          <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent)]">
            / Featured Projects
          </span>
          <p className="mt-2.5 text-[12px] leading-[1.65] text-[var(--text-muted)]">
            Real-world and personal projects that showcase product thinking, technical depth and
            impact.
          </p>
        </Reveal>

        {/* Right 3-Column Project Cards */}
        <StaggerContainer
          stagger={0.07}
          className="grid min-w-0 grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((project) => (
            <StaggerItem
              key={project.number}
              className="glass-card flex min-w-0 flex-col justify-between rounded-2xl p-4"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3">
                    <CompanyBadge type={project.badgeType} size="sm" />
                    <div>
                      <h3 className="text-[14px] font-bold leading-snug text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      {project.status && (
                        <span className="mt-1 inline-block rounded border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--accent-strong)]">
                          {project.status}
                        </span>
                      )}
                    </div>
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="rounded-md p-1 text-[var(--text-muted)] transition hover:bg-[var(--accent-hover-bg)] hover:text-[var(--text-primary)]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="p-1 text-[var(--text-muted)] opacity-50" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>

                {/* Stack Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: "var(--tag-bg)",
                        borderColor: "var(--tag-border)",
                      }}
                      className="rounded border px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="mt-3 text-[11.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                {/* Impact Callout Box */}
                <div
                  style={{
                    backgroundColor: "var(--accent-pill-bg)",
                    borderColor: "var(--accent-soft-border)",
                  }}
                  className="flex items-start gap-2.5 rounded-xl border p-2.5 text-[11px] leading-[1.45] font-semibold text-[var(--text-primary)]"
                >
                  <ImpactIcon type={project.impactIcon} />
                  <span>{project.impact}</span>
                </div>

                {/* Expandable Technical Highlights & Repo Links */}
                <details
                  style={{ borderColor: "var(--divider)" }}
                  className="group border-t pt-2 text-[11px] text-[var(--text-muted)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-[var(--text-primary)] transition hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
                    <span>Key highlights</span>
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-2 space-y-1 pl-1 text-[11px] leading-[1.55] text-[var(--text-secondary)]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {(project.link || project.github || project.backend) && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-3 pt-1">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[var(--accent)] hover:text-[var(--text-primary)]"
                        >
                          <span>{project.linkLabel ?? "View"}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[var(--accent)] hover:text-[var(--text-primary)]"
                        >
                          <Github className="h-3 w-3" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.backend && (
                        <a
                          href={project.backend}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[var(--accent)] hover:text-[var(--text-primary)]"
                        >
                          <Code2 className="h-3 w-3" />
                          <span>Backend</span>
                        </a>
                      )}
                    </div>
                  )}
                </details>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
