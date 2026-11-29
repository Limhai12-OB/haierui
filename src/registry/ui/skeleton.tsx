"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";

type SkeletonProps = {
  /** Size and shape, e.g. "h-4 w-32 rounded-md" or "size-10 rounded-full". */
  className?: string;
  style?: CSSProperties;
  /** Seconds for the shimmer to cross once. */
  duration?: number;
};

/** A placeholder block with a shimmer sweeping across it while content loads. */
export function Skeleton({ className = "h-4 w-full rounded-md", style, duration = 1.4 }: SkeletonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden className={`relative overflow-hidden bg-zinc-200/80 dark:bg-white/[0.07] ${className}`} style={style}>
      {!reduceMotion && (
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/10"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration, ease: "easeInOut", repeat: Infinity }}
        />
      )}
    </div>
  );
}
