"use client";

import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { portfolio } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="03 / Technical Stack"
          title="Languages, backend frameworks, AI systems, and shipping tools."
          description="Core technologies organized by system layer — from backend services and data stores to applied AI pipelines."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolio.skillGroups.map((group, idx) => (
            <Reveal
              key={group.index}
              delay={idx * 0.05}
              className="card-backlight gloss-surface flex flex-col rounded-2xl border border-white/[0.11] bg-[#0c0c14]/76 p-6 hover:-translate-y-1 hover:border-[#ff2e4c]/45 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#ff2e4c]">
                    {group.index}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#7c7875] uppercase">
                    {group.items.length} Items
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#f5f3f0]">
                  {group.category}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#a8a4a0] sm:text-sm">
                  {group.description}
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[#e4e4e7] transition-colors duration-150 hover:border-[#ff2e4c]/40 hover:text-[#f5f3f0]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
