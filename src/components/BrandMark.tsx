import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  showLabel?: boolean;
}

export function BrandMark({ className, showLabel = true }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#121216] transition-all duration-200 group-hover:border-[#ff2e4c]/70 group-hover:shadow-[0_0_20px_-4px_rgba(255,46,76,0.6)]">
        <span className="font-[family-name:var(--font-display)] text-[11px] font-bold tracking-[0.06em] text-[#f5f3f0]">
          SBK
        </span>
        <span
          aria-hidden="true"
          className="absolute top-1 right-1 h-1.5 w-1.5 rounded-[1px] bg-[#ff2e4c] shadow-[0_0_8px_rgba(255,46,76,0.9)]"
        />
      </span>
      {showLabel && (
        <span className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.08em] text-[#f5f3f0]">
            Sharvandeep
          </span>
          <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#7c7875] uppercase">
            Full-Stack · AI
          </span>
        </span>
      )}
    </span>
  );
}
