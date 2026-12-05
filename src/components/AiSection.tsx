"use client";

import { BrainCircuit, Code2, Layers3, Users, Zap } from "lucide-react";
import { aiCapabilities } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

function CapabilityIcon({ type }: { type: (typeof aiCapabilities)[number]["icon"] }) {
  const cls = "h-5 w-5 text-[var(--accent-strong)]";
  if (type === "brain") return <BrainCircuit className={cls} />;
  if (type === "layers") return <Layers3 className={cls} />;
  if (type === "code") return <Code2 className={cls} />;
  if (type === "users") return <Users className={cls} />;
  return <Zap className={cls} />;
}

export default function AiSection() {
  return (
    <section id="ai" className="py-6 lg:py-8">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-7">
        <Reveal>
          <div className="neo-glass-panel rounded-2xl p-5 sm:p-6">
            <div className="grid gap-6 lg:grid-cols-[190px_repeat(5,1fr)] lg:items-start">
              {/* Left Intro */}
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent)]">
                  / AI &amp; GenAI Engineering
                </span>
                <p className="mt-2.5 text-[12px] leading-[1.65] text-[var(--text-secondary)]">
                  Applying Generative AI in real-world workflows to build practical, reliable
                  solutions and improve engineering productivity.
                </p>
              </div>

              {/* 5 Capabilities */}
              <StaggerContainer
                stagger={0.06}
                className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-5 lg:gap-0"
              >
                {aiCapabilities.map((item) => (
                  <StaggerItem
                    key={item.title}
                    hoverLift={false}
                    className="group min-w-0 lg:border-l lg:border-[var(--divider)] lg:px-4 lg:first:pl-4"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--accent-soft-bg)",
                        borderColor: "var(--accent-soft-border)",
                      }}
                      className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105"
                    >
                      <CapabilityIcon type={item.icon} />
                    </div>
                    <h3 className="text-[12.5px] font-bold leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-[1.55] text-[var(--text-secondary)]">
                      {item.text}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
