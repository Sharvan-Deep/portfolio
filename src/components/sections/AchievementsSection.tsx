"use client";

import { ArrowUpRight, Award, GitPullRequest, Trophy } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { portfolio } from "@/data/portfolio";
import { isValidExternalUrl } from "@/lib/utils";

export function AchievementsSection() {
  const featured = portfolio.achievements.find((a) => a.featured);
  const secondary = portfolio.achievements.filter((a) => !a.featured);

  return (
    <section
      id="achievements"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="04 / Recognition & Open Source"
          title="Hackathon recognition, agent-evaluation builds, and open-source PRs."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Prominent JPMC Code for Good Spotlight */}
          {featured && (
            <Reveal className="lg:col-span-7">
              <div className="card-backlight gloss-surface relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#ff2e4c]/38 bg-[#0c0c14]/78 p-7 hover:-translate-y-0.5 sm:p-9">
                <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#ff2e4c]/[0.07] blur-[70px]" />

                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#ff2e4c]/40 bg-[#ff2e4c]/10 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#ff2e4c] uppercase">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      {featured.badge}
                    </span>
                    <span className="font-mono text-xs text-[#a8a4a0]">{featured.year}</span>
                  </div>

                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-[#f5f3f0] sm:text-3xl lg:text-[2.1rem] lg:leading-[1.12]">
                    {featured.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-[#a8a4a0]">
                    {featured.organization}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#d4d4d8] sm:text-[15px]">
                    {featured.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                    {featured.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#a8a4a0]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff2e4c]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 rounded-xl border border-white/[0.08] bg-[#0b0b0e] p-4 sm:p-5">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
                      Escalation Architecture Snapshot
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {[
                        { num: "01", label: "Stored Retrieval", sub: "Fast repeat answers" },
                        { num: "02", label: "Context Summary", sub: "Captures work done" },
                        { num: "03", label: "Mentor Draft", sub: "Structured escalation" },
                      ].map((step) => (
                        <div
                          key={step.num}
                          className="rounded-lg border border-white/[0.07] bg-[#131318] p-3"
                        >
                          <span className="font-mono text-[10px] text-[#ff2e4c]">{step.num}</span>
                          <p className="mt-1 text-xs font-medium text-[#f5f3f0]">{step.label}</p>
                          <p className="mt-0.5 text-[11px] text-[#7c7875]">{step.sub}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] text-[#ff2e4c] uppercase">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>Flagship Case Study · Project 01</span>
                  </div>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f5f3f0] transition-colors hover:text-[#ff2e4c]"
                  >
                    <span>Explore Build</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          )}

          {/* Secondary Achievement + Open Source */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondary.map((item, idx) => (
              <Reveal key={item.id} delay={0.06 + idx * 0.05} className="flex-1">
                <div className="card-backlight gloss-surface flex h-full flex-col justify-between rounded-2xl border border-white/[0.12] bg-[#0c0c14]/76 p-6 hover:-translate-y-0.5 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#d4d4d8] uppercase">
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-[#7c7875]">{item.year}</span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#f5f3f0]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#a8a4a0]">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#d4d4d8]">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#ff2e4c]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isValidExternalUrl(item.githubUrl) && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#ff2e4c] hover:underline"
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}

            {/* Open Source Contributions */}
            <Reveal delay={0.14}>
              <div className="card-backlight gloss-surface rounded-2xl border border-white/[0.12] bg-[#0c0c14]/76 p-6 hover:-translate-y-0.5 sm:p-7">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#ff2e4c] uppercase">
                  <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Source Contributions</span>
                </div>
                <p className="mt-3 text-sm text-[#a8a4a0]">
                  {portfolio.openSource.summary}
                </p>

                <div className="mt-4 space-y-2.5">
                  {portfolio.openSource.repositories.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#15151a] px-4 py-3 transition-colors hover:border-[#ff2e4c]/40"
                    >
                      <div>
                        <p className="font-mono text-xs font-medium text-[#f5f3f0] group-hover:text-[#ff2e4c]">
                          {repo.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#7c7875]">{repo.note}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#7c7875] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff2e4c]" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
