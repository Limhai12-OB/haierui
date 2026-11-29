"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import type { RefObject } from "react";

type ScrollProgressProps = {
  /** Scrolling element to track. Defaults to the page. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Pin to the top of the viewport. Turn off to place it yourself, e.g. sticky inside a scroll box. */
  fixed?: boolean;
  /** Show the percentage read next to the bar. */
  showPercentage?: boolean;
  className?: string;
};

/** A reading-progress bar that springs along as you scroll. */
export function ScrollProgress({ containerRef, fixed = true, showPercentage = false, className = "" }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const percentage = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}%`);

  return (
    <div className={`${fixed ? "fixed inset-x-0 top-0" : "sticky top-0"} z-50 flex items-center gap-2 ${className}`}>
      <div className="h-1 flex-1 overflow-hidden bg-zinc-200/60 dark:bg-white/10">
        <motion.div className="h-full origin-left bg-gradient-to-r from-orange-500 to-pink-500" style={{ scaleX }} />
      </div>
      {showPercentage && (
        <motion.span aria-hidden className="w-9 pr-2 text-right text-xs font-medium tabular-nums text-zinc-500">
          {percentage}
        </motion.span>
      )}
    </div>
  );
}
