"use client";

import { useState } from "react";
import { ArrowUpRight, Award, FlaskConical } from "lucide-react";
import { TiltCard } from "@/components/InteractivePrimitives";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { ProjectCaseStudyModal } from "@/components/projects/ProjectCaseStudyModal";
import { ProjectVisual } from "@/components/projects/ProjectCardVisuals";
import { portfolio, type ProjectItem } from "@/data/portfolio";
import { cn, isValidExternalUrl } from "@/lib/utils";

function StatusBadge({ status }: { status: ProjectItem["status"] }) {
  const styles =
    status === "Finalist"
      ? "border-[#ff2e4c]/40 bg-[#ff2e4c]/10 text-[#ff2e4c]"
      : status === "Ongoing"
        ? "border-amber-400/35 bg-amber-400/[0.08] text-amber-300"
        : "border-white/[0.12] bg-white/[0.04] text-[#d4d4d8]";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase",
        styles
      )}
    >
      {status === "Finalist" && <Award className="h-3 w-3" aria-hidden="true" />}
      {status === "Ongoing" && (
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
      )}
      {status}
    </span>
  );
}

function TechChipList({ items, limit }: { items: string[]; limit?: number }) {
  const displayed = limit ? items.slice(0, limit) : items;
  return (
    <div className="flex flex-wrap gap-1.5">
      {displayed.map((tech) => (
        <span
          key={tech}
          className="rounded border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10.5px] text-[#d4d4d8]"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function ProjectExternalLinks({ links }: { links: ProjectItem["links"] }) {
  const valid = links.filter((l) => isValidExternalUrl(l.url));
  if (valid.length === 0) return null;
  return (
    <>
      {valid.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a8a4a0] transition-colors hover:text-[#ff2e4c]"
        >
          <span>{link.label}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      ))}
    </>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const flagship = portfolio.projects[0];
  const featured = portfolio.projects[1];
  const thirdProject = portfolio.projects[2];
  const pairBottom = portfolio.projects.slice(3, 5);

  return (
    <section
      id="projects"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="02 / Selected Engineering Work"
            title="Case studies built around real workflows, not isolated demos."
            description="Each project breaks down the problem, system architecture, key engineering decisions, and current build status."
          />
          <p className="font-mono text-[11px] tracking-[0.12em] text-[#7c7875] uppercase">
            05 Core Projects · 02 Lab Builds
          </p>
        </div>

        {/* PROJECT 01 — FLAGSHIP FULL-WIDTH CASE STUDY */}
        <Reveal className="mt-12">
          <TiltCard maxTilt={2.6}>
            <article className="card-backlight gloss-surface group relative overflow-hidden rounded-2xl border border-[#ff2e4c]/35 bg-[#0c0c14]/78 hover:border-[#ff2e4c]/60">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2e4c]/60 via-[#ff2e4c]/20 to-transparent" />
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.14em] text-[#ff2e4c]">
                    PROJECT {flagship.index} · FLAGSHIP
                  </span>
                  <StatusBadge status={flagship.status} />
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-[#f5f3f0] sm:text-3xl lg:text-[2.1rem] lg:leading-[1.12]">
                  {flagship.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[#a8a4a0]">
                  {flagship.organization}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#a8a4a0] sm:text-[15px]">
                  {flagship.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
                      Problem
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#d4d4d8]">
                      Reduce repeated student dependence on mentors without shipping an ungrounded chatbot.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
                      Engineering Approach
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#d4d4d8]">
                      Direct retrieval for repeat queries plus auto-drafted mentor escalation summarizing student progress.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <TechChipList items={flagship.techStack} />
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(flagship)}
                    className="gloss-btn inline-flex items-center gap-2 rounded-full bg-[#f5f3f0] px-5 py-2.5 text-xs font-semibold text-[#060607] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff2e4c] hover:text-white hover:shadow-[0_0_26px_-4px_rgba(255,46,76,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] active:scale-[0.97]"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <ProjectExternalLinks links={flagship.links} />
                </div>
              </div>

              <div className="lg:col-span-6">
                <ProjectVisual type={flagship.visualType} />
              </div>
            </div>
          </article>
          </TiltCard>
        </Reveal>

        {/* PROJECT 02 — FEATURED CASE STUDY */}
        <Reveal delay={0.05} className="mt-6">
          <TiltCard maxTilt={2.6}>
            <article className="card-backlight gloss-surface group overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0c0c14]/78 hover:border-[#ff2e4c]/45">
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <ProjectVisual type={featured.visualType} />
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.14em] text-[#a8a4a0]">
                    PROJECT {featured.index} · {featured.category}
                  </span>
                  <StatusBadge status={featured.status} />
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.025em] text-[#f5f3f0] sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[#7c7875]">
                  {featured.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#a8a4a0] sm:text-[15px]">
                  {featured.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-5 text-xs leading-relaxed text-[#d4d4d8]">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#ff2e4c]" />
                    <span>Donations, fund-utilization tracking, events, public feedback & volunteer invite emails.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#ff2e4c]" />
                    <span>Node.js tool registry and executor where the model selects and combines multiple tools in one request.</span>
                  </li>
                </ul>

                <div className="mt-6">
                  <TechChipList items={featured.techStack} />
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(featured)}
                    className="gloss-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-[#f5f3f0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff2e4c] hover:bg-[#ff2e4c] hover:text-white hover:shadow-[0_0_26px_-4px_rgba(255,46,76,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] active:scale-[0.97]"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <ProjectExternalLinks links={featured.links} />
                </div>
              </div>
            </div>
          </article>
          </TiltCard>
        </Reveal>

        {/* PROJECT 03 — FULL-WIDTH RAG CASE STUDY */}
        {thirdProject && (
          <Reveal delay={0.05} className="mt-6">
            <TiltCard maxTilt={2.6}>
              <article className="card-backlight gloss-surface flex h-full flex-col justify-between rounded-2xl border border-white/[0.12] bg-[#0c0c14]/78 p-6 hover:border-[#ff2e4c]/45 sm:p-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs tracking-[0.14em] text-[#a8a4a0]">
                        PROJECT {thirdProject.index} · {thirdProject.category}
                      </span>
                      <StatusBadge status={thirdProject.status} />
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.025em] text-[#f5f3f0] sm:text-3xl">
                      {thirdProject.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#a8a4a0] sm:text-[15px]">
                      {thirdProject.summary}
                    </p>

                    <div className="mt-5">
                      <TechChipList items={thirdProject.techStack} />
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveProject(thirdProject)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5f3f0] transition-colors hover:text-[#ff2e4c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]"
                      >
                        <span>Inspect Architecture</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <ProjectExternalLinks links={thirdProject.links} />
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <ProjectVisual type={thirdProject.visualType} compact />
                  </div>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        )}

        {/* PROJECTS 04 & 05 — COMPACT ARCHITECTURAL CARDS */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {pairBottom.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06} className="h-full">
              <TiltCard maxTilt={3.4} className="h-full">
                <article className="card-backlight gloss-surface flex h-full flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#0c0c13]/78 p-6 hover:border-[#ff2e4c]/40">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#7c7875]">
                      PROJECT {project.index} · {project.category}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#ff2e4c]">
                      {project.metricsLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#f5f3f0]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a8a4a0]">
                    {project.summary}
                  </p>

                  <div className="mt-4">
                    <ProjectVisual type={project.visualType} compact />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
                  <TechChipList items={project.techStack} />
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#f5f3f0] transition-colors hover:text-[#ff2e4c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* ADDITIONAL ENGINEERING & HACKATHON LAB */}
        <Reveal delay={0.08} className="mt-14">
          <div className="flex items-center gap-2.5 pb-5">
            <FlaskConical className="h-4 w-4 text-[#ff2e4c]" aria-hidden="true" />
            <h3 className="font-mono text-xs tracking-[0.16em] text-[#f5f3f0] uppercase">
              Additional Engineering & Hackathon Builds
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {portfolio.additionalWork.map((project) => (
              <TiltCard key={project.id} maxTilt={3.4} className="h-full">
                <article
                  className="card-backlight gloss-surface flex h-full flex-col justify-between rounded-xl border border-dashed border-white/[0.16] bg-[#0b0b12]/78 p-5 hover:border-[#ff2e4c]/50 sm:p-6"
                >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#ff2e4c]">
                      {project.index} · {project.year}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>
                  <h4 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5f3f0]">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#a8a4a0] sm:text-sm">
                    {project.summary}
                  </p>
                  <div className="mt-4">
                    <ProjectVisual type={project.visualType} compact />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <TechChipList items={project.techStack} limit={5} />
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#f5f3f0] transition-colors hover:text-[#ff2e4c]"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
              </TiltCard>
            ))}
          </div>
        </Reveal>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
