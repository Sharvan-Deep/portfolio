"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { ProjectVisual } from "@/components/projects/ProjectCardVisuals";
import type { ProjectItem } from "@/data/portfolio";
import { isValidExternalUrl } from "@/lib/utils";

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  const validLinks = project?.links.filter((l) => isValidExternalUrl(l.url)) ?? [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0f0f13] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] uppercase">
                  <span className="text-[#ff2e4c]">Project {project.index}</span>
                  <span className="text-[#52525b]">·</span>
                  <span className="text-[#a8a4a0]">{project.status}</span>
                  <span className="text-[#52525b]">·</span>
                  <span className="text-[#7c7875]">{project.year}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.025em] text-[#f5f3f0] sm:text-3xl"
                >
                  {project.title}
                </h3>
                {project.organization && (
                  <p className="mt-1 text-sm text-[#a8a4a0]">{project.organization}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-[#a8a4a0] transition-colors hover:border-white/25 hover:text-[#f5f3f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="relative flex-1 overflow-hidden">
            <div className="max-h-[calc(90dvh-116px)] space-y-7 overflow-y-auto px-6 py-6 pb-10 sm:px-8 sm:py-7 sm:pb-12">
              <ProjectVisual type={project.visualType} />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#ff2e4c] uppercase">
                    Problem
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a8a4a0]">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#ff2e4c] uppercase">
                    What I Built
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a8a4a0]">
                    {project.whatIBuilt}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#ff2e4c] uppercase">
                  Key Engineering Decisions
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.engineeringDecisions.map((decision, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#d4d4d8]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff2e4c]" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#ff2e4c] uppercase">
                  Technical Implementation
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.implementationHighlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 rounded-lg border border-white/[0.07] bg-[#141418] p-3 text-xs leading-relaxed text-[#a8a4a0]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff2e4c]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#7c7875] uppercase">
                  Stack & Architecture
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#e4e4e7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links Footer */}
              {validLinks.length > 0 && (
                <div className="border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap gap-3">
                    {validLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#ff2e4c] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_-6px_rgba(255,46,76,0.7)] transition-opacity hover:opacity-90"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0f0f13] to-transparent"
            />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
