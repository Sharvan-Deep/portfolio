"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Database, GitBranch, Layers, Mic, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArchNode {
  id: string;
  layer: string;
  title: string;
  subtitle: string;
  projectRef: string;
  detail: string;
  stack: string[];
  icon: typeof Layers;
}

const NODES: ArchNode[] = [
  {
    id: "api",
    layer: "01 · Backend & APIs",
    title: "Full-Stack Platforms",
    subtitle: "REST · JWT · Role Workflows",
    projectRef: "Bhumi NGO · Skill Tracking · Career Assessment",
    detail:
      "Layered backend architectures across Node/Express, Django REST Framework, and Spring Boot with relational SQL and MongoDB schemas.",
    stack: ["Node.js", "Spring Boot", "Django REST", "JWT"],
    icon: Layers,
  },
  {
    id: "orchestration",
    layer: "02 · Orchestration",
    title: "Tool-Calling Registry",
    subtitle: "Multi-tool execution loop",
    projectRef: "Bhumi NGO Platform",
    detail:
      "Gemini/Gemma selects and combines backend tools — events, profiles, attendance, progress, goals — executed by a Node.js registry.",
    stack: ["Gemini/Gemma", "Node.js", "Registry"],
    icon: GitBranch,
  },
  {
    id: "rag",
    layer: "03 · Retrieval",
    title: "RAG & Answer Lookup",
    subtitle: "FAISS · Direct retrieval",
    projectRef: "Barabari Support · Research Paper RAG",
    detail:
      "Retrieval-first stored answers for repeated queries, plus page-aware PDF chunking with MiniLM embeddings and paper/page citations.",
    stack: ["FAISS", "LangChain", "MiniLM"],
    icon: Database,
  },
  {
    id: "escalation",
    layer: "04 · Human-in-Loop",
    title: "Mentor Escalation",
    subtitle: "Conversation summary draft",
    projectRef: "JPMC Code for Good 2026 Finalist",
    detail:
      "When human judgment is needed, automatically drafts a mentor message summarizing what the student has already covered.",
    stack: ["Triage Gate", "Summary Draft"],
    icon: ShieldAlert,
  },
  {
    id: "edge",
    layer: "05 · On-Device",
    title: "Offline Voice & Vision",
    subtitle: "whisper.cpp · Vosk fallback",
    projectRef: "RoadGuardian AI · Gesture 3D",
    detail:
      "Always-on offline Android speech detection with LOW/MEDIUM/HIGH phrase weights and real-time MediaPipe hand-gesture modes.",
    stack: ["Kotlin", "whisper.cpp", "Vosk", "OpenCV"],
    icon: Mic,
  },
  {
    id: "evals",
    layer: "06 · Local & Evals",
    title: "Local LLM & Grading",
    subtitle: "Ollama · FastAPI · Docker",
    projectRef: "OpenEnv Meta Hackathon 2026",
    detail:
      "Deterministic ticket-routing grader (0.4 / 0.3 / 0.3) via FastAPI reset/step/state endpoints and local Qwen2 0.5B inference.",
    stack: ["Ollama", "FastAPI", "Pydantic", "Docker"],
    icon: Cpu,
  },
];

export function HeroArchitecture() {
  const [selectedId, setSelectedId] = useState<string>("orchestration");
  const active = NODES.find((n) => n.id === selectedId) ?? NODES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="card-backlight gloss-surface animate-float-slow relative overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0c0c14]/78 p-5 shadow-[0_26px_72px_-24px_rgba(255,46,76,0.32)] sm:p-6">
      <div className="pointer-events-none absolute inset-0 bg-fine-grid opacity-55" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff2e4c]/40 to-transparent" />

      <div className="relative flex items-center justify-between border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#ff2e4c]" />
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#f5f3f0] uppercase">
            System Architecture Map
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#7c7875] uppercase">
          Interactive · Select node
        </span>
      </div>

      {/* Node Grid */}
      <div className="relative mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {NODES.map((node) => {
          const Icon = node.icon;
          const isSelected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              onMouseEnter={() => setSelectedId(node.id)}
              className={cn(
                "group relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]",
                isSelected
                  ? "border-[#ff2e4c]/55 bg-[#ff2e4c]/[0.06]"
                  : "border-white/[0.08] bg-[#131317]/80 hover:border-white/20 hover:bg-[#17171c]"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={cn(
                    "font-mono text-[10px] tracking-[0.12em] uppercase transition-colors",
                    isSelected ? "text-[#ff2e4c]" : "text-[#7c7875]"
                  )}
                >
                  {node.layer}
                </span>
                <Icon
                  className={cn(
                    "h-3.5 w-3.5 transition-colors",
                    isSelected ? "text-[#ff2e4c]" : "text-[#7c7875] group-hover:text-[#a8a4a0]"
                  )}
                  aria-hidden="true"
                />
              </div>
              <span className="mt-2 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[-0.01em] text-[#f5f3f0]">
                {node.title}
              </span>
              <span className="mt-0.5 font-mono text-[11px] text-[#a8a4a0]">
                {node.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Node Inspector */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="relative mt-4 rounded-xl border border-white/[0.08] bg-[#141418] p-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#ff2e4c]/30 bg-[#ff2e4c]/10 text-[#ff2e4c]">
              <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#ff2e4c] uppercase">
                Implemented in
              </p>
              <p className="text-xs font-medium text-[#f5f3f0]">{active.projectRef}</p>
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#a8a4a0]">{active.detail}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {active.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#d4d4d8]"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="relative mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[#7c7875]">
        <span>REQUEST → API → AI LAYER → EXECUTION</span>
        <span className="text-[#a8a4a0]">06 MODULES</span>
      </div>
    </div>
  );
}
