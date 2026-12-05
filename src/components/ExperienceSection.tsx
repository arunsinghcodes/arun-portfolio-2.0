import { Calendar, MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import { CompanyBadge } from "./TechIcons";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-divider py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1220px] gap-6 px-5 sm:px-7 lg:grid-cols-[175px_1fr] lg:items-start">
        {/* Left Sidebar */}
        <div className="pt-1">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-purple-400">
            / Experience
          </span>
          <h2 className="mt-1.5 text-[24px] font-extrabold leading-tight tracking-tight text-white">
            My Journey
          </h2>
          <p className="mt-2.5 text-[12px] leading-[1.65] text-[#9f9cb5]">
            A 5+ year journey of building products, automating workflows and solving real-world
            problems at scale.
          </p>
        </div>

        {/* Right Timeline */}
        <div className="relative pl-6 sm:pl-8">
          {/* Vertical glowing purple spine */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[5px] w-px bg-gradient-to-b from-purple-400 via-purple-500/50 to-purple-500/10 sm:left-[7px]"
          />

          <div className="space-y-4">
            {experience.map((job) => (
              <article key={job.company} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-6 h-2.5 w-2.5 rounded-full sm:-left-8 sm:h-3 sm:w-3 ${
                    job.current
                      ? "bg-purple-400 shadow-[0_0_12px_#c084fc] ring-4 ring-purple-500/20"
                      : "border border-purple-400/70 bg-[#131528]"
                  }`}
                />

                <div className="glass-card rounded-xl p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-center gap-3.5">
                      <CompanyBadge type={job.badge} />
                      <div>
                        <h3 className="text-[14.5px] font-bold leading-snug text-white">
                          {job.role}
                        </h3>
                        <p className="text-[12px] font-medium text-[#b9b4d0]">{job.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] font-medium text-[#a5a2bb] sm:justify-end">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-purple-400" />
                        {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-purple-400" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 pl-1 text-[12px] leading-[1.65] text-[#b4b2c7]">
                    {job.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400/80" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
