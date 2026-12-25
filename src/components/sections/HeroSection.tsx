"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { HeroArchitecture } from "@/components/HeroArchitecture";
import { MagneticWrap } from "@/components/InteractivePrimitives";
import { MorphingHeroSquare } from "@/components/MorphingHeroSquare";
import { SocialLinks } from "@/components/SocialLinks";
import { portfolio } from "@/data/portfolio";

interface HeroSectionProps {
  resumePdfAvailable: boolean;
}

export function HeroSection({ resumePdfAvailable }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.08] pt-28 pb-18 sm:pt-36 sm:pb-24 lg:pt-38 lg:pb-28"
    >
      {/* Dimensional hero radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[460px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,46,76,0.14)_0%,rgba(139,92,246,0.08)_42%,rgba(59,130,246,0.04)_65%,transparent_80%)] blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.12em] uppercase"
        >
          <span className="gloss-surface inline-flex items-center gap-2 rounded-full border border-[#ff2e4c]/40 bg-[#ff2e4c]/[0.1] px-3.5 py-1 text-[#ff7086] shadow-[0_0_26px_-6px_rgba(255,46,76,0.65)]">
            <span className="animate-pulse-crimson h-1.5 w-1.5 rounded-full bg-[#ff2e4c]" />
            {portfolio.identity.availability}
          </span>
          <span className="text-[#8e8a86]">{portfolio.identity.name}</span>
        </motion.div>

        {/* Main Hero Stage — Copy · Signature Morphing Square · Architecture Map */}
        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-8 xl:grid-cols-[minmax(0,1.06fr)_204px_minmax(0,0.94fr)] xl:gap-5">
          {/* Left: Editorial Positioning & Actions */}
          <div className="order-1 lg:col-span-7 xl:col-span-1">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-mono text-[11px] tracking-[0.09em] text-[#b0aca8] uppercase sm:text-xs"
            >
              {portfolio.identity.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-balance font-[family-name:var(--font-display)] text-[2.45rem] leading-[1.04] font-semibold tracking-[-0.035em] text-[#f5f3f0] sm:text-5xl xl:text-[3.45rem]"
            >
              Engineering intelligent products,{" "}
              <span className="text-[#a8a4a0]">from backend systems to</span>{" "}
              <span className="bg-gradient-to-r from-[#ff2e4c] via-[#ff5470] to-[#a78bfa] bg-clip-text text-transparent">
                AI experiences.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#b0aca8] sm:text-[17px]"
            >
              {portfolio.identity.supportingStatement}
            </motion.p>

            {/* Primary Magnetic Glossy Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticWrap>
                <a
                  href="#projects"
                  className="gloss-btn group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff2e4c] via-[#e11d48] to-[#c026d3]/90 px-5.5 py-3 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(255,46,76,0.8),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_44px_-4px_rgba(255,46,76,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050508] active:scale-[0.97]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.18}>
                {resumePdfAvailable ? (
                  <a
                    href={portfolio.resume.publicPath}
                    download={portfolio.resume.filename}
                    className="gloss-btn gloss-surface inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5.5 py-3 text-sm font-medium text-[#f5f3f0] transition-colors duration-200 hover:border-[#ff2e4c]/55 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] active:scale-[0.97]"
                  >
                    <Download className="h-4 w-4 text-[#b0aca8]" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <Link
                    href={portfolio.resume.viewPath}
                    className="gloss-btn gloss-surface inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5.5 py-3 text-sm font-medium text-[#f5f3f0] transition-colors duration-200 hover:border-[#ff2e4c]/55 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] active:scale-[0.97]"
                  >
                    <Download className="h-4 w-4 text-[#b0aca8]" aria-hidden="true" />
                    <span>View Resume</span>
                  </Link>
                )}
              </MagneticWrap>

              <MagneticWrap strength={0.16}>
                <a
                  href="#contact"
                  className="gloss-btn inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.02] px-5 py-3 text-sm font-medium text-[#b0aca8] backdrop-blur-md transition-colors duration-200 hover:border-white/25 hover:text-[#f5f3f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] active:scale-[0.97]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </MagneticWrap>
            </motion.div>

            {/* Secondary Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex flex-col gap-3"
            >
              <SocialLinks links={portfolio.socials} />
            </motion.div>

            {/* Academic Credential Bar */}
            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.09] pt-6 sm:grid-cols-4"
            >
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#827e7a] uppercase">
                  University
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#f5f3f0]">KL University</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#827e7a] uppercase">
                  Program
                </dt>
                <dd className="mt-1.5 whitespace-nowrap text-sm font-medium text-[#f5f3f0]">
                  CSE · 2028
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#827e7a] uppercase">
                  CGPA
                </dt>
                <dd className="mt-1.5 whitespace-nowrap font-mono text-sm font-semibold text-[#ff4d67]">
                  {portfolio.identity.cgpa}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#827e7a] uppercase">
                  Recognition
                </dt>
                <dd className="mt-1.5 whitespace-nowrap text-sm font-medium text-[#f5f3f0]">
                  JPMC CFG ’26
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Center: Signature Rotating → Morphing Glossy Square */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 relative z-20 flex items-center justify-center lg:order-3 lg:col-span-12 xl:order-2 xl:col-span-1"
          >
            <MorphingHeroSquare />
          </motion.div>

          {/* Right: Interactive Glossy Architecture Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 lg:order-2 lg:col-span-5 xl:order-3 xl:col-span-1"
          >
            <HeroArchitecture />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
