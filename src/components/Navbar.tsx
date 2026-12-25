"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface NavbarProps {
  resumePdfAvailable: boolean;
}

export function Navbar({ resumePdfAvailable }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sectionIds = portfolio.navLinks.map((l) => l.href.replace("#", ""));
    let ticking = false;

    const updateActive = () => {
      setScrolled(window.scrollY > 24);

      const scrollBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (scrollBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        ticking = false;
        return;
      }

      const triggerY = window.innerHeight * 0.34;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveId(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#060607]/88 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#home"
            className="group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]"
            aria-label="Sharvandeep Bhardwaj Kancharana — Home"
          >
            <BrandMark />
          </a>

          <nav
            aria-label="Primary"
            className="gloss-surface isolate hidden items-center gap-1 rounded-full border border-white/[0.12] bg-[#0e0e16]/72 px-2 py-1.5 backdrop-blur-xl lg:flex"
          >
            {portfolio.navLinks.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveId(id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]",
                    isActive
                      ? "text-[#060607]"
                      : "text-[#a8a4a0] transition-colors duration-150 hover:text-[#f5f3f0]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 z-0 rounded-full bg-[#f5f3f0]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={resumePdfAvailable ? portfolio.resume.publicPath : portfolio.resume.viewPath}
              className="gloss-btn hidden items-center gap-2 rounded-full border border-[#ff2e4c]/45 bg-[#ff2e4c]/[0.12] px-4 py-2 text-xs font-semibold tracking-wide text-[#ff7086] shadow-[0_0_24px_-8px_rgba(255,46,76,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff2e4c] hover:bg-[#ff2e4c] hover:text-white hover:shadow-[0_0_28px_-4px_rgba(255,46,76,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Resume</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-[#111114] text-[#f5f3f0] transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] lg:hidden"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#060607] lg:hidden"
          >
            <div className="flex h-[72px] items-center justify-between border-b border-white/[0.08] px-5 sm:px-8">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="group"
              >
                <BrandMark />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#111114] text-[#f5f3f0]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              aria-label="Mobile"
              className="flex flex-col justify-between px-6 py-10"
              style={{ height: "calc(100dvh - 72px)" }}
            >
              <div className="flex flex-col divide-y divide-white/[0.08]">
                {portfolio.navLinks.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-5 font-[family-name:var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[#f5f3f0] transition-colors hover:text-[#ff2e4c]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#7c7875]">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </div>

              <div className="space-y-4 pt-6">
                <Link
                  href={resumePdfAvailable ? portfolio.resume.publicPath : portfolio.resume.viewPath}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ff2e4c] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(255,46,76,0.75)] transition-opacity hover:opacity-90"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </Link>
                <p className="text-center font-mono text-[11px] text-[#7c7875]">
                  {portfolio.identity.degreeShort} · CGPA {portfolio.identity.cgpa}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
