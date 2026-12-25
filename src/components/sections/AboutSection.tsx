"use client";

import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { portfolio } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={portfolio.about.eyebrow}
              title={portfolio.about.heading}
            />
            <Reveal delay={0.12} className="mt-8 border-l-2 border-[#ff2e4c]/70 pl-5">
              <p className="font-[family-name:var(--font-display)] text-base leading-relaxed font-medium text-[#f5f3f0] sm:text-lg">
                “{portfolio.identity.positioningStatement}”
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08} className="space-y-5 text-base leading-[1.75] text-[#a8a4a0]">
              {portfolio.about.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {portfolio.about.principles.map((item, idx) => (
                <Reveal
                  key={item.index}
                  delay={0.12 + idx * 0.06}
                  className="card-backlight gloss-surface rounded-xl border border-white/[0.11] bg-[#0c0c14]/76 p-5 hover:-translate-y-1 hover:border-[#ff2e4c]/40"
                >
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#ff2e4c]">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-sm font-semibold text-[#f5f3f0]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#a8a4a0]">
                    {item.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
