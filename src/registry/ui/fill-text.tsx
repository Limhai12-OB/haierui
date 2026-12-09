"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type RefObject } from "react";

type FillTextProps = {
  text: string;
  /** Fill color. */
  color?: string;
  /** Scrolling element to track. Defaults to the page. */
  containerRef?: RefObject<HTMLElement | null>;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
};

/** Outlined text that fills with color from left to right as it scrolls through the viewport. */
export function FillText({ text, color = "#f97316", containerRef, as = "h2", className = "" }: FillTextProps) {
  const Tag = as;
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, container: containerRef, offset: ["start 0.9", "end 0.4"] });
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0 ${100 - v * 100}% 0 0)`);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <Tag className="text-zinc-300 dark:text-zinc-700" style={{ WebkitTextStroke: "1.5px currentColor", WebkitTextFillColor: "transparent" }}>
        {text}
      </Tag>
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ clipPath: reduceMotion ? "none" : clipPath, color }}>
        <Tag className="m-0">{text}</Tag>
      </motion.div>
    </div>
  );
}
