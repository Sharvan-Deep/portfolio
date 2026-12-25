"use client";

const PARTICLES = [
  { top: "12%", left: "8%", size: 2, color: "bg-[#ff2e4c]/55", dur: "14s", delay: "0s" },
  { top: "24%", left: "22%", size: 1.5, color: "bg-blue-400/50", dur: "18s", delay: "-3s" },
  { top: "16%", left: "78%", size: 2, color: "bg-violet-400/50", dur: "16s", delay: "-6s" },
  { top: "34%", left: "62%", size: 1.5, color: "bg-white/40", dur: "20s", delay: "-2s" },
  { top: "48%", left: "14%", size: 2, color: "bg-violet-400/45", dur: "17s", delay: "-9s" },
  { top: "56%", left: "88%", size: 2, color: "bg-[#ff2e4c]/50", dur: "15s", delay: "-5s" },
  { top: "68%", left: "34%", size: 1.5, color: "bg-blue-400/45", dur: "19s", delay: "-11s" },
  { top: "74%", left: "72%", size: 2, color: "bg-white/35", dur: "22s", delay: "-4s" },
  { top: "86%", left: "18%", size: 1.5, color: "bg-[#ff2e4c]/45", dur: "16s", delay: "-7s" },
  { top: "88%", left: "54%", size: 2, color: "bg-violet-400/40", dur: "21s", delay: "-1s" },
  { top: "38%", left: "92%", size: 1.5, color: "bg-blue-400/40", dur: "18s", delay: "-12s" },
  { top: "62%", left: "4%", size: 1.5, color: "bg-white/30", dur: "23s", delay: "-8s" },
  { top: "8%", left: "48%", size: 2, color: "bg-[#ff2e4c]/40", dur: "19s", delay: "-10s" },
  { top: "44%", left: "44%", size: 1.5, color: "bg-blue-300/35", dur: "24s", delay: "-14s" },
];

/**
 * Full-page GPU-friendly glossy ambient background:
 * Uses pre-softened large radial gradients (NO heavy runtime blur() filter passes)
 * and a dedicated GPU-translated pointer light element so cursor & scroll run at 60-120fps.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050508]"
    >
      {/* Multi-tone atmospheric depth base (obsidian + red, blue, violet washes) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 80% 55% at 15% 8%, rgba(255,46,76,0.16), transparent 62%)",
            "radial-gradient(ellipse 70% 50% at 88% 18%, rgba(59,130,246,0.12), transparent 60%)",
            "radial-gradient(ellipse 65% 55% at 52% 92%, rgba(139,92,246,0.13), transparent 62%)",
            "linear-gradient(180deg, rgba(10,10,16,0.35) 0%, rgba(5,5,8,0.85) 100%)",
          ].join(", "),
        }}
      />

      {/* Pointer-reactive soft diffused orb (GPU translate3d only — zero page recalc) */}
      <div
        id="ambient-pointer-light"
        className="ambient-pointer-light fixed top-0 left-0 h-[720px] w-[720px] rounded-full will-change-transform"
        style={{
          transform: "translate3d(25vw, 15vh, 0)",
          background:
            "radial-gradient(circle, rgba(255,46,76,0.11) 0%, rgba(139,92,246,0.06) 36%, rgba(59,130,246,0.03) 58%, transparent 74%)",
        }}
      />

      {/* Pre-softened slowly drifting aurora orbs (no expensive CSS blur filter!) */}
      <div
        className="animate-aurora-1 absolute -top-[22%] -left-[16%] h-[760px] w-[760px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,46,76,0.22) 0%, rgba(190,18,60,0.09) 38%, transparent 68%)",
        }}
      />
      <div
        className="animate-aurora-2 absolute top-[18%] -right-[16%] h-[740px] w-[740px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.17) 0%, rgba(99,102,241,0.08) 40%, transparent 68%)",
        }}
      />
      <div
        className="animate-aurora-3 absolute -bottom-[22%] left-[18%] h-[760px] w-[760px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.19) 0%, rgba(225,29,72,0.07) 40%, transparent 68%)",
        }}
      />

      {/* Architectural hairline grid overlay */}
      <div className="bg-editorial-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_90%_85%_at_50%_40%,black,transparent)]" />

      {/* Subtle glossy diagonal sheen */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.025) 38%, transparent 50%, rgba(139,92,246,0.03) 68%, transparent 82%)",
        }}
      />

      {/* Minimal drifting dust particles */}
      <div className="absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className={`animate-particle-drift absolute rounded-full ${p.color}`}
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: "0 0 6px currentColor",
            }}
          />
        ))}
      </div>

      {/* Subtle sweeping horizontal energy lines */}
      <div className="animate-scan absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#ff2e4c]/35 to-transparent" />
      <div className="animate-scan-delayed absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/25 to-transparent" />

      {/* Lightweight fine grain texture (no mix-blend-overlay compositing cost) */}
      <div
        className="absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "180px 180px",
        }}
      />
    </div>
  );
}
