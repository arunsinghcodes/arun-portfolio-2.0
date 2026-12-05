import { BrainCircuit, Code2, Layers3, Users, Zap } from "lucide-react";
import { aiCapabilities } from "@/lib/data";

function CapabilityIcon({ type }: { type: (typeof aiCapabilities)[number]["icon"] }) {
  const cls = "h-5 w-5 text-purple-300";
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
        <div className="rounded-2xl border border-purple-400/30 bg-gradient-to-br from-[#161430]/90 via-[#0e1020]/95 to-[#131029]/90 p-5 shadow-[0_0_55px_rgba(124,58,237,0.14)] sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[190px_repeat(5,1fr)] lg:items-start">
            {/* Left Intro */}
            <div>
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-purple-400">
                / AI &amp; GenAI Engineering
              </span>
              <p className="mt-2.5 text-[12px] leading-[1.65] text-[#b4b2c7]">
                Applying Generative AI in real-world workflows to build practical, reliable
                solutions and improve engineering productivity.
              </p>
            </div>

            {/* 5 Capabilities */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-5 lg:gap-0">
              {aiCapabilities.map((item) => (
                <div
                  key={item.title}
                  className="lg:border-l lg:border-white/[0.08] lg:px-4 lg:first:pl-4"
                >
                  <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/25 bg-purple-500/10">
                    <CapabilityIcon type={item.icon} />
                  </div>
                  <h3 className="text-[12.5px] font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-[1.55] text-[#a9a6bf]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
