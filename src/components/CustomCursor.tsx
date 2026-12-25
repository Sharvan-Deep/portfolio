"use client";

import { useEffect, useRef } from "react";

const IDLE_SIZE = 26;
const IDLE_RADIUS = 6;
const IDLE_SPIN_DEG_PER_SEC = 52;
const BUTTON_PAD = 6;

function readBorderRadius(el: Element): number {
  const parsed = parseFloat(window.getComputedStyle(el).borderTopLeftRadius);
  return Number.isNaN(parsed) ? 12 : parsed;
}

/**
 * Ultra-smooth, zero-lag Custom Cursor:
 * - Red precision center dot updates synchronously inside `pointermove` (0-frame lag).
 * - Rotating square uses framerate-independent exponential smoothing in `rAF` with
 *   NO conflicting CSS transitions on size/position/transform.
 * - On buttons/links ONLY (never cards): smoothly settles upright (0°) and hugs the
 *   exact button position, dimensions, and corner radius.
 * - Updates the ambient pointer light directly on its own element (never documentElement)
 *   to avoid full-page CSS style recalculations.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const squareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    document.documentElement.classList.add("has-custom-cursor");

    const ambientLightEl = document.getElementById("ambient-pointer-light");

    let mouseX = -100;
    let mouseY = -100;

    let sqX = -100;
    let sqY = -100;
    let sqW = IDLE_SIZE;
    let sqH = IDLE_SIZE;
    let sqR = IDLE_RADIUS;
    let angle = 0;

    let ambientX = window.innerWidth * 0.5;
    let ambientY = window.innerHeight * 0.35;

    let visible = false;
    let pressing = false;
    let activeBtn: HTMLElement | null = null;
    let cachedRadius = 12;
    let lastCard: HTMLElement | null = null;
    let lastCardRect: DOMRect | null = null;
    let styleState: "idle" | "button" = "idle";

    let rafId = 0;
    let running = false;
    let lastTime = performance.now();

    const applyDot = () => {
      const dot = dotRef.current;
      if (!dot) return;
      const scale = pressing ? 0.65 : activeBtn ? 0.72 : 1;
      dot.style.opacity = visible ? (activeBtn ? "0.48" : "1") : "0";
      dot.style.transform = `translate3d(${mouseX}px,${mouseY}px,0) translate(-50%,-50%) scale(${scale})`;
    };

    const setSquareStyle = (isBtn: boolean) => {
      const sq = squareRef.current;
      if (!sq) return;
      const next: "idle" | "button" = isBtn ? "button" : "idle";
      if (next === styleState) return;
      styleState = next;
      if (isBtn) {
        sq.style.borderColor = "rgba(255, 62, 92, 0.94)";
        sq.style.backgroundColor = "rgba(255, 46, 76, 0.08)";
        sq.style.boxShadow =
          "0 0 22px rgba(255, 46, 76, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.25)";
      } else {
        sq.style.borderColor = "rgba(255, 46, 76, 0.78)";
        sq.style.backgroundColor = "rgba(255, 46, 76, 0.03)";
        sq.style.boxShadow = "0 0 14px rgba(255, 46, 76, 0.24)";
      }
    };

    const findButton = (el: Element | null): HTMLElement | null => {
      if (!el) return null;
      const match = el.closest("a, button, [role='button']");
      if (!(match instanceof HTMLElement)) return null;
      if (match.hasAttribute("disabled") || match.getAttribute("aria-disabled") === "true") {
        return null;
      }
      const rect = match.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0 || rect.width > window.innerWidth * 0.85) {
        return null;
      }
      return match;
    };

    const wake = () => {
      if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    const updateCardGlow = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      const card = target.closest(".card-backlight") as HTMLElement | null;
      if (!card) {
        lastCard = null;
        lastCardRect = null;
        return;
      }
      if (card !== lastCard || !lastCardRect) {
        lastCard = card;
        lastCardRect = card.getBoundingClientRect();
      }
      card.style.setProperty("--mx", `${mouseX - lastCardRect.left}px`);
      card.style.setProperty("--my", `${mouseY - lastCardRect.top}px`);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;

      // 0-frame lag: move red dot synchronously on pointermove
      applyDot();

      // Update active button only when target changes
      const el = e.target instanceof Element ? e.target : null;
      const nextBtn = findButton(el);
      if (nextBtn !== activeBtn) {
        activeBtn = nextBtn;
        if (activeBtn) {
          cachedRadius = readBorderRadius(activeBtn);
        }
        setSquareStyle(Boolean(activeBtn));
        applyDot();
      }

      updateCardGlow(e.target);

      // Snap square instantly on very first entry instead of flying in from (-100, -100)
      if (sqX < -50) {
        sqX = mouseX;
        sqY = mouseY;
      }

      wake();
    };

    const onScroll = () => {
      lastCardRect = null;
      if (!visible) return;
      const el = document.elementFromPoint(mouseX, mouseY);
      const nextBtn = findButton(el);
      if (nextBtn !== activeBtn) {
        activeBtn = nextBtn;
        if (activeBtn) cachedRadius = readBorderRadius(activeBtn);
        setSquareStyle(Boolean(activeBtn));
        applyDot();
      }
      wake();
    };

    const onDown = () => {
      pressing = true;
      applyDot();
      wake();
    };

    const onUp = () => {
      pressing = false;
      applyDot();
      wake();
    };

    const onLeave = () => {
      visible = false;
      activeBtn = null;
      lastCard = null;
      lastCardRect = null;
      setSquareStyle(false);
      applyDot();
    };

    const onEnter = () => {
      visible = true;
      applyDot();
      wake();
    };

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Smooth ambient pointer glow applied ONLY to its dedicated element (zero page recalc)
      if (ambientLightEl && visible) {
        const aLerp = 1 - Math.exp(-5.5 * dt);
        ambientX += (mouseX - ambientX) * aLerp;
        ambientY += (mouseY - ambientY) * aLerp;
        ambientLightEl.style.transform = `translate3d(${(ambientX - 360).toFixed(1)}px, ${(ambientY - 360).toFixed(1)}px, 0)`;
      }

      let targetX = mouseX;
      let targetY = mouseY;
      let targetW = IDLE_SIZE;
      let targetH = IDLE_SIZE;
      let targetR = IDLE_RADIUS;
      let posRate = 18;
      let shapeRate = 15;

      if (activeBtn && document.body.contains(activeBtn)) {
        const rect = activeBtn.getBoundingClientRect();
        targetX = rect.left + rect.width / 2;
        targetY = rect.top + rect.height / 2;
        targetW = rect.width + BUTTON_PAD;
        targetH = rect.height + BUTTON_PAD;
        targetR =
          cachedRadius >= Math.min(rect.width, rect.height) / 2
            ? Math.min(targetW, targetH) / 2
            : cachedRadius + BUTTON_PAD / 2;
        posRate = 22;
        shapeRate = 18;
        // Shortest upright snap to 0° (never sideways!)
        const angRate = 1 - Math.exp(-16 * dt);
        angle += (0 - angle) * angRate;
        if (Math.abs(angle) < 0.25) angle = 0;
      } else {
        angle += IDLE_SPIN_DEG_PER_SEC * dt;
        // Keep square angle inside [-45, 45) once nearly square -> seamless spin & <=45° snap
        if (Math.abs(sqW - sqH) < 3 && angle >= 45) {
          angle -= 90;
        }
      }

      const pLerp = 1 - Math.exp(-posRate * dt);
      const sLerp = 1 - Math.exp(-shapeRate * dt);

      sqX += (targetX - sqX) * pLerp;
      sqY += (targetY - sqY) * pLerp;
      sqW += (targetW - sqW) * sLerp;
      sqH += (targetH - sqH) * sLerp;
      sqR += (targetR - sqR) * sLerp;

      const sq = squareRef.current;
      if (sq) {
        const pressScale = pressing ? (activeBtn ? 0.96 : 0.86) : 1;
        sq.style.opacity = visible ? (activeBtn ? "0.96" : "0.88") : "0";
        sq.style.width = `${sqW.toFixed(1)}px`;
        sq.style.height = `${sqH.toFixed(1)}px`;
        sq.style.borderRadius = `${sqR.toFixed(1)}px`;
        sq.style.transform = `translate3d(${sqX.toFixed(1)}px,${sqY.toFixed(1)}px,0) translate(-50%,-50%) rotate(${angle.toFixed(2)}deg) scale(${pressScale})`;
      }

      if (visible) {
        rafId = window.requestAnimationFrame(render);
      } else {
        running = false;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[95] hidden md:block"
    >
      {/* Rotating glossy square outline (NO CSS transition on size/transform -> zero lag!) */}
      <div
        ref={squareRef}
        className="fixed top-0 left-0 border-[1.5px] will-change-transform"
        style={{
          opacity: 0,
          width: IDLE_SIZE,
          height: IDLE_SIZE,
          borderRadius: IDLE_RADIUS,
          borderColor: "rgba(255, 46, 76, 0.78)",
          backgroundColor: "rgba(255, 46, 76, 0.03)",
          boxShadow: "0 0 14px rgba(255, 46, 76, 0.24)",
        }}
      />

      {/* Vivid red precision center dot (moves synchronously with mouse -> 0-frame lag!) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-[#ff2e4c] shadow-[0_0_12px_rgba(255,46,76,0.95)] will-change-transform"
        style={{ opacity: 0 }}
      >
        <span className="absolute inset-[2.5px] rounded-full bg-white/90" />
      </div>
    </div>
  );
}
