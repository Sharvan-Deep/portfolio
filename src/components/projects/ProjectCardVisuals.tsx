"use client";

import { ArrowDown, ArrowRight, CheckCircle2, FileText, GitMerge, Mic, ShieldAlert, Wrench } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectItem["visualType"];
  compact?: boolean;
}

export function ProjectVisual({ type, compact = false }: ProjectVisualProps) {
  switch (type) {
    case "barabari-escalation":
      return (
        <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0b0e] p-5 sm:p-6">
          <div className="pointer-events-none absolute inset-0 bg-fine-grid opacity-45" />
          <div className="relative flex items-center justify-between pb-4 font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
            <span>Support & Escalation Pipeline</span>
            <span className="text-[#ff2e4c]">Workflow</span>
          </div>

          <div className="relative space-y-3">
            {/* Step 1 */}
            <div className="flex items-center gap-3 rounded-lg border border-white/[0.1] bg-[#131318] px-4 py-3">
              <span className="font-mono text-[10px] text-[#ff2e4c]">01</span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#f5f3f0]">Student Project Query</p>
                <p className="mt-0.5 text-[11px] text-[#a8a4a0]">
                  Contextualized within mentor-digitization platform
                </p>
              </div>
            </div>

            {/* Architectural T-junction Connector */}
            <div className="relative hidden flex-col items-center sm:flex" aria-hidden="true">
              <span className="h-3 w-px bg-white/15" />
              <div className="grid w-full grid-cols-2">
                <div className="flex justify-center border-t border-white/15">
                  <span className="h-3 w-px bg-white/15" />
                </div>
                <div className="flex justify-center border-t border-white/15">
                  <span className="h-3 w-px bg-white/15" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center sm:hidden" aria-hidden="true">
              <span className="h-3 w-px bg-white/15" />
            </div>

            {/* Branching Paths */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#ff2e4c]/35 bg-[#ff2e4c]/[0.05] p-3.5">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#ff2e4c] uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Repeated Query</span>
                </div>
                <p className="mt-2 text-xs font-medium text-[#f5f3f0]">
                  Direct Stored Answer Retrieval
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#a8a4a0]">
                  Returns verified stored guidance immediately to keep responses fast and reduce mentor load.
                </p>
              </div>

              <div className="rounded-lg border border-white/[0.12] bg-[#131318] p-3.5">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#f5f3f0] uppercase">
                  <ShieldAlert className="h-3.5 w-3.5 text-[#f59e0b]" aria-hidden="true" />
                  <span>Needs Human Mentor</span>
                </div>
                <p className="mt-2 text-xs font-medium text-[#f5f3f0]">
                  Automated Mentor Escalation
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#a8a4a0]">
                  Drafts the mentor message from the student–bot chat and summarizes what was already covered.
                </p>
              </div>
            </div>

            {/* Bottom Outcome */}
            <div className="flex flex-col items-start gap-2 rounded-lg border border-white/[0.07] bg-[#101014] px-3.5 py-2.5 font-mono text-[10px] text-[#a8a4a0] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <span>Student–Bot History</span>
              <ArrowDown className="h-3 w-3 text-[#7c7875] sm:hidden" aria-hidden="true" />
              <ArrowRight className="hidden h-3 w-3 text-[#7c7875] sm:block" aria-hidden="true" />
              <span>Summary + Draft Message</span>
              <ArrowDown className="h-3 w-3 text-[#7c7875] sm:hidden" aria-hidden="true" />
              <ArrowRight className="hidden h-3 w-3 text-[#7c7875] sm:block" aria-hidden="true" />
              <span className="text-[#f5f3f0]">Human Mentor Handoff</span>
            </div>
          </div>
        </div>
      );

    case "bhumi-tool-calling":
      return (
        <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0b0e] p-5 sm:p-6">
          <div className="pointer-events-none absolute inset-0 bg-fine-grid opacity-45" />
          <div className="relative flex items-center justify-between pb-4 font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
            <span>Tool-Calling Execution</span>
            <span className="text-[#ff2e4c]">@google/genai</span>
          </div>

          <div className="relative space-y-3">
            <div className="rounded-lg border border-white/[0.1] bg-[#131318] px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#a8a4a0] uppercase">Model Layer</span>
                <span className="rounded border border-[#ff2e4c]/30 bg-[#ff2e4c]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#ff2e4c]">
                  Gemini / Gemma
                </span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#f5f3f0]">
                Selects & combines multiple tools in a single request
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 font-mono text-[10px] text-[#7c7875]">
              <GitMerge className="h-3.5 w-3.5 text-[#ff2e4c]" aria-hidden="true" />
              <span>Node.js Tool Registry & Executor</span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                "Event Creation",
                "Student Profile",
                "Attendance",
                "Progress Update",
                "Goal Updates",
                "Volunteer & Event Ops",
              ].map((tool) => (
                <div
                  key={tool}
                  className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#131318] px-3 py-2 text-[11px] text-[#e4e4e7]"
                >
                  <Wrench className="h-3 w-3 shrink-0 text-[#ff2e4c]" aria-hidden="true" />
                  <span className="truncate">{tool}</span>
                </div>
              ))}
            </div>

            {!compact && (
              <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3 font-mono text-[10px] text-[#7c7875]">
                <span>JWT Auth</span>
                <span>·</span>
                <span>Admin APIs</span>
                <span>·</span>
                <span>Nodemailer Invites</span>
                <span>·</span>
                <span>Fund Tracking</span>
              </div>
            )}
          </div>
        </div>
      );

    case "rag-citations":
      return (
        <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0b0e] p-4 sm:p-5">
          <div className="pointer-events-none absolute inset-0 bg-fine-grid opacity-40" />
          <div className="relative flex items-center justify-between pb-3 font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
            <span>Local Citation Pipeline</span>
            <span className="text-[#ff2e4c]">Offline LLM</span>
          </div>
          <div className="relative grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { step: "01", label: "Multi-PDFs", sub: "Page-aware" },
              { step: "02", label: "MiniLM", sub: "Embeddings" },
              { step: "03", label: "FAISS", sub: "Top-k index" },
              { step: "04", label: "Qwen2 0.5B", sub: "Via Ollama" },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-white/[0.08] bg-[#131318] p-2.5"
              >
                <span className="font-mono text-[9px] text-[#ff2e4c]">{item.step}</span>
                <p className="mt-1 text-xs font-medium text-[#f5f3f0]">{item.label}</p>
                <p className="text-[10px] text-[#7c7875]">{item.sub}</p>
              </div>
            ))}
          </div>
          <div className="relative mt-2.5 flex items-center justify-between rounded-lg border border-[#ff2e4c]/20 bg-[#ff2e4c]/[0.04] px-3 py-2 font-mono text-[10px] text-[#d4d4d8]">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="h-3 w-3 text-[#ff2e4c]" aria-hidden="true" />
              Output: Paper & Page Citations
            </span>
            <span className="text-[#a8a4a0]">+ Concept Map</span>
          </div>
        </div>
      );

    case "roadguardian-voice":
      return (
        <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0b0e] p-4 sm:p-5">
          <div className="pointer-events-none absolute inset-0 bg-fine-grid opacity-40" />
          <div className="relative flex items-center justify-between pb-3 font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <Mic className="h-3 w-3 text-[#f59e0b]" aria-hidden="true" />
              Offline Speech Fallback
            </span>
            <span className="text-[#f59e0b]">Ongoing</span>
          </div>
          <div className="relative grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-white/[0.09] bg-[#131318] px-3 py-2.5">
              <p className="font-mono text-[10px] text-[#a8a4a0]">Primary ASR</p>
              <p className="mt-0.5 text-xs font-medium text-[#f5f3f0]">C++ whisper.cpp</p>
            </div>
            <div className="rounded-lg border border-dashed border-white/15 bg-[#131318]/70 px-3 py-2.5">
              <p className="font-mono text-[10px] text-[#a8a4a0]">Fallback ASR</p>
              <p className="mt-0.5 text-xs font-medium text-[#f5f3f0]">Vosk On-Device</p>
            </div>
          </div>
          <div className="relative mt-2.5 flex items-center gap-2">
            <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-[#a8a4a0]">
              LOW
            </span>
            <span className="rounded border border-amber-400/30 bg-amber-400/[0.07] px-2 py-1 font-mono text-[10px] text-amber-300">
              MEDIUM
            </span>
            <span className="rounded border border-red-400/35 bg-red-400/[0.08] px-2 py-1 font-mono text-[10px] text-red-300">
              HIGH
            </span>
            <ArrowRight className="h-3 w-3 shrink-0 text-[#7c7875]" aria-hidden="true" />
            <span className="truncate font-mono text-[10px] text-[#f5f3f0]">
              SOS · SMS · Live Location
            </span>
          </div>
        </div>
      );

    case "skill-tracking":
      return (
        <div className="rounded-lg border border-white/[0.07] bg-[#0b0b0e] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#a8a4a0]">
            <span className="text-[#ff2e4c]">RBAC</span>
            <span>Student · Faculty · Admin</span>
          </div>
          <div className="mt-2.5 flex items-center gap-1 font-mono text-[10px]">
            {["Upload", "Verify", "Score", "Alerts"].map((step, idx) => (
              <div key={step} className="flex flex-1 items-center gap-1">
                <div className="flex-1 rounded border border-white/[0.08] bg-[#131318] px-1.5 py-1.5 text-center text-[#d4d4d8]">
                  {step}
                </div>
                {idx < 3 && (
                  <ArrowRight className="h-2.5 w-2.5 shrink-0 text-[#7c7875]" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case "career-assessment":
      return (
        <div className="rounded-lg border border-white/[0.07] bg-[#0b0b0e] p-3.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#a8a4a0]">
            <span className="text-[#ff2e4c]">LAYERS</span>
            <span>Spring Boot REST</span>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px]">
            {["Controller", "Service", "Repository"].map((layer, idx) => (
              <div key={layer} className="flex flex-1 items-center gap-1.5">
                <div className="flex-1 rounded border border-white/[0.08] bg-[#131318] px-2 py-1.5 text-center text-[#d4d4d8]">
                  {layer}
                </div>
                {idx < 2 && <ArrowRight className="h-3 w-3 shrink-0 text-[#7c7875]" aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
      );

    case "openenv-routing":
      return (
        <div className="rounded-lg border border-white/[0.07] bg-[#0b0b0e] p-3.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#7c7875]">
            <span>DETERMINISTIC GRADER</span>
            <span className="text-[#ff2e4c]">reset / step / state</span>
          </div>
          <div className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full bg-[#ff2e4c]" style={{ width: "40%" }} />
            <div className="h-full bg-[#f5f3f0]/80" style={{ width: "30%" }} />
            <div className="h-full bg-[#7c7875]" style={{ width: "30%" }} />
          </div>
          <div className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-[10px] text-[#a8a4a0]">
            <span>0.4 Department</span>
            <span>0.3 Priority</span>
            <span>0.3 Escalation</span>
          </div>
        </div>
      );

    case "gesture-3d":
      return (
        <div className="rounded-lg border border-white/[0.07] bg-[#0b0b0e] p-3.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#7c7875]">
            <span>MEDIAPIPE → PYOPENGL</span>
            <span className="text-[#ff2e4c]">4 MODES</span>
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-1.5 font-mono text-[10px]">
            {["Draw", "Particles", "Objects", "Camera"].map((mode) => (
              <div
                key={mode}
                className="rounded border border-white/[0.08] bg-[#131318] px-2 py-1.5 text-center text-[#d4d4d8]"
              >
                {mode}
              </div>
            ))}
          </div>
        </div>
      );
  }
}
