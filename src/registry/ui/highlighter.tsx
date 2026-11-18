"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type HighlighterProps = {
  children: ReactNode;
  /** marker = highlighter pen, underline = drawn line, circle = hand-drawn ring */
  variant?: "marker" | "underline" | "circle";
  /** Seconds to wait after scrolling into view. */
  delay?: number;
  /** Classes for the mark's color, e.g. "bg-sky-300/60" (marker) or "stroke-sky-500" (circle). */
  colorClassName?: string;
  className?: string;
};

const ease = [0.65, 0, 0.35, 1] as const;

export function Highlighter({
  children,
  variant = "marker",
  delay = 0.2,
  colorClassName,
  className = "",
}: HighlighterProps) {
  const inView = { once: true, amount: 0.8 } as const;

  return (
    <span className={`relative isolate inline-block ${className}`}>
      {variant === "marker" && (
        <motion.span
          aria-hidden
          className={`absolute -inset-x-1 inset-y-[0.08em] -z-10 origin-left -rotate-1 rounded-[0.2em] ${
            colorClassName ?? "bg-orange-300/70 dark:bg-orange-500/45"
          }`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={inView}
          transition={{ duration: 0.7, delay, ease }}
        />
      )}
      {variant === "underline" && (
        <motion.span
          aria-hidden
          className={`absolute -bottom-[0.05em] left-0 h-[0.12em] w-full origin-left rounded-full ${
            colorClassName ?? "bg-orange-500 dark:bg-orange-400"
          }`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={inView}
          transition={{ duration: 0.6, delay, ease }}
        />
      )}
      {variant === "circle" && (
        <svg
          aria-hidden
          viewBox="0 0 200 60"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-[0.45em] -inset-y-[0.3em] h-[calc(100%+0.6em)] w-[calc(100%+0.9em)] overflow-visible"
        >
          <motion.path
            d="M 101 6 C 46 3 6 14 6 31 C 6 49 52 57 104 55 C 158 53 195 43 194 27 C 193 11 150 3 92 8"
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className={colorClassName ?? "stroke-orange-500 dark:stroke-orange-400"}
            // Hidden until it starts drawing, or the round line cap shows as a dot.
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={inView}
            transition={{ duration: 0.9, delay, ease }}
          />
        </svg>
      )}
      {children}
    </span>
  );
}
