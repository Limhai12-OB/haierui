"use client";

import { motion } from "motion/react";
import type { ComponentProps } from "react";

type BorderBeamCardProps = ComponentProps<"div"> & {
  /** Leading color of the beam. */
  colorFrom?: string;
  /** Trailing color of the beam. */
  colorTo?: string;
  /** Seconds for the beam to travel around the card once. */
  duration?: number;
};

export function BorderBeamCard({
  children,
  className = "",
  colorFrom = "#fb923c",
  colorTo = "#e11d48",
  duration = 4,
  ...props
}: BorderBeamCardProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-zinc-900/[0.06] dark:bg-white/10 p-px ${className}`} {...props}>
      {/* A large rotating conic gradient; only the 1px edge around the inner card shows. */}
      <motion.div
        aria-hidden
        className="absolute -inset-[150%]"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, ${colorFrom} 50deg, ${colorTo} 90deg, transparent 120deg)`,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative h-full rounded-[15px] bg-white dark:bg-zinc-950 p-6">{children}</div>
    </div>
  );
}
