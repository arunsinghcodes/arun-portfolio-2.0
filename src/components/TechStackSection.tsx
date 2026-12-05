"use client";

import { Cloud, Database, Layers3, Monitor, Settings, Sparkles } from "lucide-react";
import { skillGroups } from "@/lib/data";
import { TechLogo } from "./TechIcons";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function CategoryHeaderIcon({ id }: { id: string }) {
  const cls = "h-4.5 w-4.5 shrink-0 text-[var(--accent)]";
  if (id === "frontend") return <Monitor className={cls} />;
  if (id === "backend") return <Layers3 className={cls} />;
  if (id === "cloud") return <Cloud className={cls} />;
  if (id === "data") return <Database className={cls} />;
  if (id === "ai") return <Sparkles className={cls} />;
  return <Settings className={cls} />;
}

export default function TechStackSection() {
  return (
    <section id="stack" className="py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1220px] gap-6 px-5 sm:px-7 lg:grid-cols-[175px_1fr] lg:items-start">
        {/* Left Sidebar Heading */}
        <Reveal className="pt-1">
          <h2 className="text-[19px] font-bold tracking-tight text-[var(--text-primary)]">
            <span className="font-mono text-[var(--accent)]">/</span> Tech Stack
          </h2>
          <p className="mt-2.5 text-[12px] leading-[1.6] text-[var(--text-muted)]">
            Technologies and tools I use to design, build, automate and deliver scalable products.
          </p>
        </Reveal>

        {/* 6 Neo-Glass Tech Category Cards */}
        <StaggerContainer
          stagger={0.06}
          className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.35fr_1.05fr_1.05fr_0.82fr_1.25fr_0.82fr]"
        >
          {skillGroups.map((group) => (
            <StaggerItem
              key={group.id}
              className="glass-card group flex min-w-0 flex-col justify-between rounded-2xl p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <CategoryHeaderIcon id={group.id} />
                  <h3 className="text-[13.5px] font-bold tracking-tight text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                </div>

                <div className="my-4 flex flex-wrap items-center gap-x-3.5 gap-y-3">
                  {group.icons.map((icon) => (
                    <div
                      key={icon}
                      className="transition-transform duration-200 group-hover:scale-105"
                    >
                      <TechLogo
                        name={icon}
                        className={
                          icon === "api"
                            ? "h-8 w-12"
                            : icon === "aws"
                            ? "h-8 w-10"
                            : "h-8 w-8 sm:h-9 sm:w-9"
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-1 text-left text-[11px] leading-[1.5] text-[var(--text-secondary)]">
                {group.summary}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
