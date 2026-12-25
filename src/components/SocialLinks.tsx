"use client";

import { useState, type SVGProps } from "react";
import { ArrowUpRight, Code2, Terminal } from "lucide-react";
import type { SocialLink } from "@/data/portfolio";
import { cn, isValidExternalUrl } from "@/lib/utils";

interface SocialLinksProps {
  links: SocialLink[];
  variant?: "compact" | "prominent";
  className?: string;
}

function GithubMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedinMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function renderIcon(id: SocialLink["id"], className: string) {
  switch (id) {
    case "github":
      return <GithubMark className={className} />;
    case "linkedin":
      return <LinkedinMark className={className} />;
    case "leetcode":
      return <Code2 className={className} aria-hidden="true" />;
    case "hackerrank":
      return <Terminal className={className} aria-hidden="true" />;
  }
}

export function SocialLinks({ links, variant = "compact", className }: SocialLinksProps) {
  const [notice, setNotice] = useState<string | null>(null);

  const handlePendingClick = (label: string) => {
    setNotice(`${label} link will be added shortly.`);
    window.setTimeout(() => {
      setNotice((prev) => (prev === `${label} link will be added shortly.` ? null : prev));
    }, 2600);
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
        {links.map((item) => {
          const active = isValidExternalUrl(item.url);

          if (active) {
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.03] text-[#f5f3f0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff2e4c]/60 hover:bg-[#ff2e4c]/[0.1] hover:text-white hover:shadow-[0_0_22px_-6px_rgba(255,46,76,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]",
                  variant === "compact" ? "px-3.5 py-2 text-xs font-medium" : "px-4 py-2.5 text-sm font-medium"
                )}
              >
                {renderIcon(item.id, "h-3.5 w-3.5 text-[#ff2e4c]")}
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handlePendingClick(item.label)}
              aria-label={`${item.label} profile link`}
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.025] text-[#c7c3bf] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff2e4c]/45 hover:bg-[#ff2e4c]/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e4c]",
                variant === "compact" ? "px-3.5 py-2 text-xs font-medium" : "px-4 py-2.5 text-sm font-medium"
              )}
            >
              {renderIcon(item.id, "h-3.5 w-3.5 text-[#8a8480] transition-colors group-hover:text-[#ff2e4c]")}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {notice && (
        <p
          role="status"
          aria-live="polite"
          className="font-mono text-[11px] text-[#ff6b81]"
        >
          {notice}
        </p>
      )}
    </div>
  );
}
