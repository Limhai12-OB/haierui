"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps } from "react";

type GradientBorderButtonProps = ComponentProps<"button"> & {
  /** Colors the border sweeps through. Repeat the first one at the end for a seamless loop. */
  colors?: string[];
  /** Seconds for one full turn. */
  duration?: number;
  /** Border thickness in pixels. */
  borderWidth?: number;
};

/** A pill button wrapped in a gradient border that spins around it. */
export function GradientBorderButton({
  colors = ["#f97316", "#facc15", "#ec4899", "#f97316"],
  duration = 3,
  borderWidth = 2,
  className = "",
  style,
  children,
  ...props
}: GradientBorderButtonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <button
      className={`group relative isolate inline-flex overflow-hidden rounded-full text-sm font-medium outline-none transition-transform active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-orange-500/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-offset-zinc-950 ${className}`}
      style={{ padding: borderWidth, ...style }}
      {...props}
    >
      {/* An oversized conic gradient spinning behind the label; only the rim shows. */}
      <motion.span
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[max(200%,8rem)]"
        style={{ x: "-50%", y: "-50%", background: `conic-gradient(from 0deg, ${colors.join(", ")})` }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      />
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-zinc-900 transition-colors group-hover:bg-white/90 dark:bg-zinc-950 dark:text-white dark:group-hover:bg-zinc-950/85">
        {children}
      </span>
    </button>
  );
}
