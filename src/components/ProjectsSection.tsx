"use client";

import { ArrowUpRight, ChevronDown, Code2, Github, Globe, Kanban, Layers3, Sparkles, Zap } from "lucide-react";
import { projects, type ProjectItem } from "@/lib/data";
import { CompanyBadge } from "./TechIcons";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function ImpactIcon({ type }: { type: ProjectItem["impactIcon"] }) {
  const cls = "h-4 w-4 shrink-0 text-[#a4632d] mt-0.5";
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
          <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#a4632d]">
            / Featured Projects
          </span>
          <p className="mt-2.5 text-[12px] leading-[1.65] text-[#6d5442]">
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
                      <h3 className="text-[14px] font-bold leading-snug text-[#2d1e14]">
                        {project.title}
                      </h3>
                      {project.status && (
                        <span className="mt-1 inline-block rounded border border-[#a4632d]/25 bg-[#f7e7d4] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#7a451c]">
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
                      className="rounded-md p-1 text-[#7a6352] transition hover:bg-[#efe0cd] hover:text-[#2d1e14]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="p-1 text-[#b59f8d]" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>

                {/* Stack Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#8c5c32]/18 bg-white/75 px-1.5 py-0.5 text-[10px] font-semibold text-[#5c4636]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="mt-3 text-[11.5px] leading-[1.6] text-[#5c4636]">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                {/* Warm Impact Callout Box */}
                <div className="flex items-start gap-2.5 rounded-xl border border-[#c98643]/30 bg-[#f7e5cf]/75 p-2.5 text-[11px] leading-[1.45] font-semibold text-[#3b2516] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
                  <ImpactIcon type={project.impactIcon} />
                  <span>{project.impact}</span>
                </div>

                {/* Expandable Technical Highlights & Repo Links */}
                <details className="group border-t border-[#8c5c32]/15 pt-2 text-[11px] text-[#6d5442]">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-[#3b2516] transition hover:text-[#a4632d] [&::-webkit-details-marker]:hidden">
                    <span>Key highlights</span>
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-2 space-y-1 pl-1 text-[11px] leading-[1.55] text-[#5c4636]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#a4632d]" />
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
                          className="inline-flex items-center gap-1 font-bold text-[#8c4b1e] hover:text-[#3b2516]"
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
                          className="inline-flex items-center gap-1 font-bold text-[#8c4b1e] hover:text-[#3b2516]"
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
                          className="inline-flex items-center gap-1 font-bold text-[#8c4b1e] hover:text-[#3b2516]"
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
