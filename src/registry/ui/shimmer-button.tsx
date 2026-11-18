"use client";

import { motion } from "motion/react";
import type { ComponentProps } from "react";

type ShimmerButtonProps = ComponentProps<"button"> & {
  /** Color of the light streak that sweeps across the button. */
  shimmerColor?: string;
  /** Seconds for one sweep. */
  duration?: number;
};

export function ShimmerButton({
  children,
  className = "",
  shimmerColor = "rgba(255, 255, 255, 0.45)",
  duration = 2.2,
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white ring-1 ring-white/15 transition-transform duration-200 active:scale-95 ${className}`}
      {...props}
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12"
        style={{
          background: `linear-gradient(90deg, transparent, ${shimmerColor}, transparent)`,
        }}
        animate={{ x: ["0%", "300%"] }}
        transition={{
          duration,
          repeat: Infinity,
          repeatDelay: 0.8,
          ease: "easeInOut",
        }}
      />
      <span className="relative z-10">{children}</span>
    </button>
  );
}
