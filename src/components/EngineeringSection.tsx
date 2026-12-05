"use client";

import { Cloud, Gauge, Globe, LayoutGrid, Network, Workflow } from "lucide-react";
import { engineeringFocus } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function FocusIcon({ type }: { type: (typeof engineeringFocus)[number]["icon"] }) {
  const cls = "h-5 w-5 text-[var(--accent-strong)]";
  if (type === "workflow") return <Workflow className={cls} />;
  if (type === "layout") return <LayoutGrid className={cls} />;
  if (type === "network") return <Network className={cls} />;
  if (type === "cloud") return <Cloud className={cls} />;
  if (type === "gauge") return <Gauge className={cls} />;
  return <Globe className={cls} />;
}

export default function EngineeringSection() {
  return (
    <section id="engineering" className="py-8 lg:py-10">
      <div className="mx-auto grid max-w-[1220px] gap-6 px-5 sm:px-7 lg:grid-cols-[175px_1fr] lg:items-center">
        {/* Left Sidebar */}
        <Reveal>
          <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent)]">
            / Engineering Focus
          </span>
          <p className="mt-2 text-[12px] leading-[1.6] text-[var(--text-muted)]">
            Core areas I work on and continuously refine to build reliable and scalable products.
          </p>
        </Reveal>

        {/* 6 Neo-Glass Focus Mini-Cards */}
        <StaggerContainer
          stagger={0.05}
          className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6"
        >
          {engineeringFocus.map((item) => (
            <StaggerItem
              key={item.title}
              className="glass-card group flex min-w-0 flex-col items-center justify-center rounded-2xl px-3 py-4 text-center"
            >
              <div
                style={{
                  backgroundColor: "var(--accent-soft-bg)",
                  borderColor: "var(--accent-soft-border)",
                }}
                className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-110"
              >
                <FocusIcon type={item.icon} />
              </div>
              <h3 className="text-[11.5px] font-bold leading-[1.35] text-[var(--text-primary)]">
                {item.title}
              </h3>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
