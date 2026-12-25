import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { portfolio } from "@/data/portfolio";
import { isResumePdfAvailable } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume summary for ${portfolio.identity.name} — Full-Stack Developer & AI Engineer.`,
};

export default function ResumePage() {
  const resumePdfAvailable = isResumePdfAvailable();

  return (
    <div className="min-h-screen bg-[#060607] text-[#f5f3f0]">
      {/* Toolbar */}
      <div className="no-print sticky top-0 z-20 border-b border-white/[0.08] bg-[#060607]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#a8a4a0] transition-colors hover:text-[#f5f3f0]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {resumePdfAvailable && (
              <a
                href={portfolio.resume.publicPath}
                download={portfolio.resume.filename}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#f5f3f0] transition-colors hover:border-white/30"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Original PDF</span>
              </a>
            )}
            <PrintResumeButton />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
        {/* Clean ATS-friendly Resume Sheet */}
        <article className="print-sheet rounded-2xl border border-white/[0.1] bg-[#111114] p-7 text-[#f5f3f0] shadow-2xl sm:p-11">
          <header className="border-b border-white/[0.1] pb-6 print:border-neutral-300">
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] sm:text-3xl print:text-black">
              {portfolio.identity.name}
            </h1>
            <p className="mt-1.5 text-sm text-[#a8a4a0] print:text-neutral-700">
              {portfolio.identity.role}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#d4d4d8] print:text-neutral-700">
              <a href={`mailto:${portfolio.contact.email}`} className="hover:text-[#ff2e4c]">
                {portfolio.contact.email}
              </a>
              <span>{portfolio.identity.location}</span>
              <span>{portfolio.identity.degreeShort}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-[#a8a4a0] print:text-neutral-700">
              {portfolio.socials
                .filter((s) => s.url)
                .map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#ff2e4c] hover:decoration-[#ff2e4c]"
                  >
                    {s.label}
                  </a>
                ))}
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#ff2e4c] uppercase print:text-neutral-900">
              Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#d4d4d8] print:text-neutral-800">
              {portfolio.identity.positioningStatement} Finalist at JPMC Code for Good 2026 (The Barabari Collective). CGPA {portfolio.identity.cgpa} at KL University. {portfolio.identity.availability}.
            </p>
          </section>

          {/* Education */}
          <section className="mt-6">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#ff2e4c] uppercase print:text-neutral-900">
              Education
            </h2>
            <div className="mt-2.5 space-y-3">
              {portfolio.education.map((edu) => (
                <div key={edu.institution} className="flex flex-col justify-between gap-1 sm:flex-row">
                  <div>
                    <p className="text-sm font-semibold text-[#f5f3f0] print:text-black">
                      {edu.institution}, {edu.location}
                    </p>
                    <p className="text-xs text-[#a8a4a0] print:text-neutral-700">{edu.degree}</p>
                    {edu.coursework && (
                      <p className="mt-1 text-xs text-[#a8a4a0] print:text-neutral-700">
                        Coursework: {edu.coursework.join(", ")}
                      </p>
                    )}
                  </div>
                  <div className="font-mono text-xs text-[#d4d4d8] sm:text-right print:text-neutral-800">
                    <p>{edu.period}</p>
                    {edu.scoreValue && (
                      <p className="mt-0.5 font-semibold text-[#ff2e4c] print:text-black">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-6">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#ff2e4c] uppercase print:text-neutral-900">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {[...portfolio.projects, ...portfolio.additionalWork].map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#f5f3f0] print:text-black">
                      {proj.title}
                      {proj.status === "Ongoing" ? " (Ongoing)" : ""}
                    </h3>
                    <span className="font-mono text-[11px] text-[#a8a4a0] print:text-neutral-600">
                      {proj.metricsLabel || proj.year}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-[#a8a4a0] print:text-neutral-600">
                    {proj.techStack.join(", ")}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#d4d4d8] print:text-neutral-800">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section className="mt-6">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#ff2e4c] uppercase print:text-neutral-900">
              Hackathons & Achievements
            </h2>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#d4d4d8] print:text-neutral-800">
              {portfolio.achievements.map((item) => (
                <li key={item.id}>
                  <span className="font-semibold text-[#f5f3f0] print:text-black">{item.title}:</span>{" "}
                  {item.summary}
                </li>
              ))}
            </ul>
          </section>

          {/* Skills & Certifications */}
          <section className="mt-6 border-t border-white/[0.08] pt-5 print:border-neutral-300">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#ff2e4c] uppercase print:text-neutral-900">
              Skills, Open Source & Certifications
            </h2>
            <div className="mt-2.5 space-y-1.5 text-xs text-[#d4d4d8] print:text-neutral-800">
              {portfolio.skillGroups.map((group) => (
                <p key={group.index}>
                  <span className="font-semibold text-[#f5f3f0] print:text-black">
                    {group.category}:
                  </span>{" "}
                  {group.items.join(", ")}
                </p>
              ))}
              <p>
                <span className="font-semibold text-[#f5f3f0] print:text-black">Open Source:</span>{" "}
                Pull requests to first-contributions and web-platform-tests.
              </p>
              <p>
                <span className="font-semibold text-[#f5f3f0] print:text-black">
                  Certifications:
                </span>{" "}
                {portfolio.certifications.map((c) => `${c.title} (${c.issuer})`).join("; ")}
              </p>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
