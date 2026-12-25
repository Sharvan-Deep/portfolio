"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

/**
 * Signature Hero Centerpiece:
 * A glossy, slowly rotating 3D-lit square that responds gently to cursor proximity
 * and smoothly morphs into a rounded "Explore Projects" pill button on hover/focus.
 */
export function MorphingHeroSquare() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rotorRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef(18);
  const speedRef = useRef(16); // deg/sec
  const hoveredRef = useRef(false);
  const [engaged, setEngaged] = useState(false);

  // Magnetic proximity translation (no React re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const magX = useSpring(rawX, { stiffness: 180, damping: 20, mass: 0.8 });
  const magY = useSpring(rawY, { stiffness: 180, damping: 20, mass: 0.8 });

  useEffect(() => {
    hoveredRef.current = engaged;
  }, [engaged]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      if (rotorRef.current) rotorRef.current.style.transform = "rotate(0deg)";
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (hoveredRef.current) {
        // Decelerate smoothly and settle upright at nearest 360° multiple
        const targetAngle = Math.round(angleRef.current / 360) * 360;
        const diff = targetAngle - angleRef.current;
        angleRef.current += diff * Math.min(dt * 9, 1);
        speedRef.current *= Math.pow(0.05, dt);
      } else {
        // Gently accelerate back to continuous ambient rotation
        speedRef.current += (18 - speedRef.current) * Math.min(dt * 3, 1);
        angleRef.current += speedRef.current * dt;
      }

      if (rotorRef.current) {
        rotorRef.current.style.transform = `rotate(${angleRef.current.toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Subtle proximity pull within 170px radius on desktop
  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || prefersReduced) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 180) {
        const factor = (1 - dist / 180) * 0.22;
        rawX.set(dx * factor);
        rawY.set(dy * factor);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [rawX, rawY]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[176px] w-full items-center justify-center sm:h-[210px]"
    >
      {/* Subtle orbital technical rings behind the square */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[168px] w-[168px] rounded-full border border-white/[0.06] sm:h-[192px] sm:w-[192px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          scale: engaged ? 1.18 : 1,
          opacity: engaged ? 0.95 : 0.55,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute h-[132px] w-[132px] rounded-full bg-[radial-gradient(circle,rgba(255,46,76,0.38)_0%,rgba(139,92,246,0.2)_45%,rgba(59,130,246,0.12)_68%,transparent_78%)] blur-2xl"
      />

      {/* Delicate dashed orbit markers */}
      <div
        aria-hidden="true"
        className="animate-spin-very-slow pointer-events-none absolute h-[156px] w-[156px] rounded-full border border-dashed border-white/[0.1]"
      />

      {/* Magnetic interactive anchor */}
      <motion.div style={{ x: magX, y: magY }} className="relative z-10">
        <a
          href="#projects"
          data-cursor="morph"
          onPointerEnter={() => setEngaged(true)}
          onPointerLeave={() => setEngaged(false)}
          onFocus={() => setEngaged(true)}
          onBlur={() => setEngaged(false)}
          aria-label="Explore Projects"
          className="group relative flex items-center justify-center focus-visible:outline-none"
        >
          {/* Continuous rotation wrapper smoothly eases to 0deg on hover */}
          <div ref={rotorRef} className="will-change-transform">
            <motion.div
              animate={{
                width: engaged ? 186 : 112,
                height: engaged ? 52 : 112,
                borderRadius: engaged ? 999 : 24,
                scale: engaged ? 1.03 : 1,
              }}
              transition={{
                type: "spring",
                stiffness: 230,
                damping: 22,
                mass: 0.85,
              }}
              whileTap={{ scale: 0.96 }}
              className="relative flex items-center justify-center overflow-hidden border backdrop-blur-xl group-focus-visible:ring-2 group-focus-visible:ring-[#ff2e4c] group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-[#050508]"
              style={{
                borderColor: engaged
                  ? "rgba(255, 75, 102, 0.85)"
                  : "rgba(255, 255, 255, 0.22)",
                background: engaged
                  ? "linear-gradient(135deg, rgba(255,46,76,0.92) 0%, rgba(190,18,60,0.94) 55%, rgba(124,58,237,0.88) 100%)"
                  : "linear-gradient(145deg, rgba(28,28,38,0.88) 0%, rgba(12,12,18,0.94) 52%, rgba(36,12,24,0.86) 100%)",
                boxShadow: engaged
                  ? "0 0 46px -4px rgba(255,46,76,0.72), 0 0 85px -16px rgba(139,92,246,0.55), inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -10px 24px rgba(0,0,0,0.28)"
                  : "0 22px 54px -14px rgba(0,0,0,0.9), 0 0 40px -14px rgba(255,46,76,0.42), inset 0 1px 1px rgba(255,255,255,0.34), inset 0 -14px 28px rgba(0,0,0,0.65)",
              }}
            >
              {/* Glossy top-left specular bevel highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.16] to-transparent"
              />

              {/* Subtle prismatic inner corner reflection */}
              <motion.span
                aria-hidden="true"
                animate={{
                  opacity: engaged ? 0 : 1,
                }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none absolute inset-[6px] rounded-[18px] border border-white/[0.1]"
                style={{
                  background:
                    "radial-gradient(circle at 22% 18%, rgba(255,255,255,0.16), transparent 45%), radial-gradient(circle at 82% 84%, rgba(59,130,246,0.18), transparent 48%), radial-gradient(circle at 80% 16%, rgba(255,46,76,0.22), transparent 44%)",
                }}
              />

              {/* Sweeping glossy light reflection on morph */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  x: engaged ? ["-120%", "140%"] : "-120%",
                  opacity: engaged ? [0, 0.85, 0] : 0,
                }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />

              {/* Idle emblem is rendered upright outside rotorRef below */}

              {/* Transformed Pill Label */}
              <motion.span
                animate={{
                  opacity: engaged ? 1 : 0,
                  scale: engaged ? 1 : 0.82,
                  y: engaged ? 0 : 4,
                }}
                transition={{ duration: 0.24, delay: engaged ? 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap font-[family-name:var(--font-display)] text-[13px] font-semibold tracking-[-0.01em] text-white"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.span>
            </motion.div>
          </div>

          {/* Upright monogram stays crisp & legible while the glass square rotates behind it */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: engaged ? 0 : 1,
              scale: engaged ? 0.68 : 1,
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-none absolute flex flex-col items-center justify-center gap-1.5"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff2e4c] shadow-[0_0_16px_rgba(255,46,76,0.95),0_0_4px_rgba(255,255,255,0.9)]" />
            <span className="font-mono text-[9px] font-semibold tracking-[0.24em] text-white/90 uppercase">
              SBK
            </span>
          </motion.div>
        </a>
      </motion.div>

      {/* Subtle caption beneath the sculpture */}
      <motion.span
        animate={{ opacity: engaged ? 0 : 0.68, y: engaged ? 4 : 0 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none absolute -bottom-1 font-mono text-[9px] tracking-[0.2em] text-[#a8a4a0] uppercase"
      >
        Hover · Transform
      </motion.span>
    </div>
  );
}
