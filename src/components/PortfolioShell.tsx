"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { CustomCursor } from "@/components/CustomCursor";
import { FloatingActions } from "@/components/FloatingActions";

export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackdrop />
      <CustomCursor />
      <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      <FloatingActions />
    </MotionConfig>
  );
}
