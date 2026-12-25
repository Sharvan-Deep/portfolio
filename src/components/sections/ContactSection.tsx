"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, FileText, Mail, MapPin, Phone } from "lucide-react";
import { MagneticWrap } from "@/components/InteractivePrimitives";
import { Reveal } from "@/components/MotionPrimitives";
import { SocialLinks } from "@/components/SocialLinks";
import { portfolio } from "@/data/portfolio";

interface ContactSectionProps {
  resumePdfAvailable: boolean;
}

export function ContactSection({ resumePdfAvailable }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[340px] w-[660px] -translate-x-1/2 rounded-full bg-[#ff2e4c]/[0.09] blur-[125px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="card-backlight gloss-surface rounded-3xl border border-[#ff2e4c]/30 bg-[#0c0c14]/80 p-8 text-center shadow-[0_28px_88px_-28px_rgba(255,46,76,0.34)] sm:p-12 lg:p-16">
          <p className="font-mono text-xs tracking-[0.18em] text-[#ff2e4c] uppercase">
            07 / Get In Touch
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.035em] text-[#f5f3f0] sm:text-5xl">
            {portfolio.contact.headline}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#a8a4a0]">
            {portfolio.contact.supporting}
          </p>

          {/* Primary Email & Copy Actions */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <MagneticWrap>
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="gloss-btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff2e4c] via-[#e11d48] to-[#9333ea]/90 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(255,46,76,0.8),inset_0_1px_0_rgba(255,255,255,0.32)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c14] active:scale-[0.97]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>
            </MagneticWrap>

            <MagneticWrap strength={0.16}>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="gloss-btn gloss-surface inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3.5 font-mono text-xs font-medium text-[#f5f3f0] transition-colors hover:border-[#ff2e4c]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c] active:scale-[0.97]"
              >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#ff2e4c]" aria-hidden="true" />
                  <span className="text-[#ff2e4c]">Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#a8a4a0]" aria-hidden="true" />
                  <span>{portfolio.contact.email}</span>
                </>
              )}
              </button>
            </MagneticWrap>

            <Link
              href={resumePdfAvailable ? portfolio.resume.publicPath : portfolio.resume.viewPath}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] px-5 py-3.5 text-sm font-medium text-[#d4d4d8] transition-colors hover:border-white/25 hover:text-[#f5f3f0]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
            </Link>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex justify-center">
            <SocialLinks links={portfolio.socials} variant="prominent" className="justify-center" />
          </div>

          {/* Location & Optional Phone */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-[#7c7875]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#a8a4a0]" aria-hidden="true" />
              {portfolio.identity.location}
            </span>
            {portfolio.contact.showPhone && (
              <a
                href={`tel:${portfolio.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f5f3f0]"
              >
                <Phone className="h-3.5 w-3.5 text-[#a8a4a0]" aria-hidden="true" />
                {portfolio.contact.phone}
              </a>
            )}
            <span className="text-[#a8a4a0]">{portfolio.identity.availability}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
