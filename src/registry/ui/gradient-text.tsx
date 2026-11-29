"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type GradientTextProps = {
  children: ReactNode;
  /** HTML tag to render. */
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Colors the gradient flows through. */
  colors?: string[];
  /** Seconds for the gradient to travel across once. */
  duration?: number;
  className?: string;
};

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p, span: motion.span };

/** Text filled with a gradient that slowly flows back and forth. */
export function GradientText({
  children,
  as = "span",
  colors = ["#f97316", "#ec4899", "#8b5cf6", "#f97316"],
  duration = 4,
  className = "",
}: GradientTextProps) {
  const reduceMotion = useReducedMotion();
  const Tag = tags[as];

  return (
    <Tag
      className={`bg-clip-text text-transparent ${className}`}
      style={{ backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`, backgroundSize: "300% 100%" }}
      animate={reduceMotion ? undefined : { backgroundPosition: ["0% 50%", "100% 50%"] }}
      transition={{ duration, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
    >
      {children}
    </Tag>
  );
}
