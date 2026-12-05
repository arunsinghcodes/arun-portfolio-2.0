"use client";

import { Cloud, Gauge, Globe, LayoutGrid, Network, Workflow } from "lucide-react";
import { engineeringFocus } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function FocusIcon({ type }: { type: (typeof engineeringFocus)[number]["icon"] }) {
  const cls = "h-5 w-5 text-purple-300";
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
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-purple-400">
            / Engineering Focus
          </span>
          <p className="mt-2 text-[12px] leading-[1.6] text-[#9f9cb5]">
            Core areas I work on and continuously refine to build reliable and scalable products.
          </p>
        </Reveal>

        {/* 6 Neo-Glass Focus Mini-Cards */}
        <StaggerContainer
          stagger={0.05}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6"
        >
          {engineeringFocus.map((item) => (
            <StaggerItem
              key={item.title}
              className="glass-card group flex flex-col items-center justify-center rounded-2xl px-3 py-4 text-center"
            >
              <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-transform duration-200 group-hover:scale-110">
                <FocusIcon type={item.icon} />
              </div>
              <h3 className="text-[11.5px] font-semibold leading-[1.35] text-[#e7e4f6]">
                {item.title}
              </h3>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
