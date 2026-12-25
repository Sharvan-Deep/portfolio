"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full bg-[#ff2e4c] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_-6px_rgba(255,46,76,0.7)] transition-all hover:bg-[#ff4762] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
