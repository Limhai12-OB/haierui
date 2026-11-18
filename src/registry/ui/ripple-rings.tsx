"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RippleRingsProps = {
  children?: ReactNode;
  /** Number of rings in flight at once. */
  rings?: number;
  /** Seconds for one ring to expand and fade. */
  duration?: number;
  className?: string;
};

export function RippleRings({ children, rings = 5, duration = 4, className = "" }: RippleRingsProps) {
  return (
    <div className={`relative isolate flex items-center justify-center overflow-hidden ${className}`}>
      <div aria-hidden className="absolute inset-0 -z-10 flex items-center justify-center">
        {Array.from({ length: rings }, (_, i) => (
          <motion.span
            key={i}
            className="absolute aspect-square w-24 rounded-full border border-zinc-900/15 bg-zinc-900/[0.025] dark:border-white/15 dark:bg-white/[0.03]"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 7, opacity: [0, 1, 0] }}
            transition={{ duration, delay: (i * duration) / rings, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
