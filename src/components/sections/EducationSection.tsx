"use client";

import { ArrowUpRight, BadgeCheck, GraduationCap } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { portfolio } from "@/data/portfolio";
import { isValidExternalUrl } from "@/lib/utils";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Education Column */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="05 / Education"
              title="Academic foundation in Computer Science."
            />

            <div className="mt-10 space-y-5">
              {portfolio.education.map((edu, idx) => (
                <Reveal
                  key={edu.institution}
                  delay={idx * 0.08}
                  className="card-backlight gloss-surface rounded-2xl border border-white/[0.12] bg-[#0c0c14]/76 p-6 hover:-translate-y-0.5 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#17171c] text-[#ff2e4c]">
                        <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5f3f0] sm:text-xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm text-[#a8a4a0]">{edu.degree}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#7c7875]">
                          {edu.location}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="inline-block rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#d4d4d8]">
                        {edu.period}
                      </span>
                      {edu.scoreValue && (
                        <p className="mt-2 font-mono text-sm font-semibold text-[#ff2e4c]">
                          {edu.scoreLabel}: {edu.scoreValue}
                        </p>
                      )}
                    </div>
                  </div>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="mt-6 border-t border-white/[0.07] pt-5">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
                        Relevant Coursework
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-[#d4d4d8]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] text-[#ff2e4c] uppercase">
                06 / Certifications
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-[#f5f3f0] sm:text-3xl">
                Verified credentials.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#a8a4a0]">
                Industry and academic credentials across cloud fundamentals, machine learning, and AI-assisted development.
              </p>
            </Reveal>

            <div className="mt-8 space-y-3.5">
              {portfolio.certifications.map((cert, idx) => {
                const hasUrl = isValidExternalUrl(cert.credentialUrl);
                return (
                  <Reveal
                    key={cert.title}
                    delay={0.08 + idx * 0.05}
                    className="card-backlight gloss-surface flex items-center justify-between gap-4 rounded-xl border border-white/[0.12] bg-[#0c0c14]/76 p-5 hover:-translate-y-0.5 hover:border-[#ff2e4c]/45"
                  >
                    <div className="flex items-start gap-3.5">
                      <BadgeCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#ff2e4c]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#f5f3f0] sm:text-base">
                          {cert.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#a8a4a0]">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    {hasUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 text-[#a8a4a0] transition-colors hover:border-[#ff2e4c]/50 hover:text-[#ff2e4c]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
