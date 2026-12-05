import { skillGroups } from "@/lib/data";
import { TechLogo } from "./TechIcons";

export default function TechStackSection() {
  return (
    <section id="stack" className="py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1220px] gap-6 px-5 sm:px-7 lg:grid-cols-[175px_1fr] lg:items-start">
        {/* Left Sidebar Heading */}
        <div className="pt-1">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-purple-400">
            / Tech Stack
          </span>
          <p className="mt-2.5 text-[12px] leading-[1.65] text-[#9f9cb5]">
            Technologies and tools I use to design, build, automate and deliver scalable products.
          </p>
        </div>

        {/* 6 Tech Category Cards */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="glass-card flex flex-col rounded-xl p-3.5"
            >
              <div className="mb-3 rounded-md border border-purple-400/20 bg-purple-500/[0.08] px-2.5 py-1 text-center text-[11.5px] font-bold text-[#e6d5ff]">
                {group.title}
              </div>

              <div className="my-1 flex min-h-[68px] flex-wrap items-center justify-center gap-2.5 px-1">
                {group.icons.map((icon) => (
                  <TechLogo key={icon} name={icon} className="h-7 w-7" />
                ))}
              </div>

              <p className="mt-3 text-center text-[10.5px] leading-[1.5] text-[#a5a2bb]">
                {group.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
