"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Layers, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Quick floating actions"
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="no-print gloss-surface fixed right-4 bottom-5 z-30 flex items-center gap-1.5 rounded-full border border-[#ff2e4c]/35 bg-[#0c0c14]/82 p-1.5 shadow-[0_14px_44px_-8px_rgba(255,46,76,0.42)] backdrop-blur-xl sm:right-6 sm:bottom-6"
        >
          <a
            href="#projects"
            aria-label="Jump to projects"
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-[#f5f3f0] transition-colors hover:bg-white/[0.08] hover:text-[#ff2e4c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]"
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Projects</span>
          </a>

          <a
            href={`mailto:${portfolio.contact.email}`}
            aria-label={`Email ${portfolio.identity.firstName}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#f5f3f0] transition-all hover:border-[#ff2e4c]/60 hover:bg-[#ff2e4c]/15 hover:text-[#ff2e4c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#ff2e4c] text-white shadow-[0_0_20px_rgba(255,46,76,0.5)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ff4762] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060607]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
