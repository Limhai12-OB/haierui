"use client";

import { motion } from "motion/react";
import { useState } from "react";

type GlitchTextProps = {
  text: string;
  /** Max horizontal offset of the color layers, in pixels. */
  intensity?: number;
  /** Only glitch while hovered. */
  hoverOnly?: boolean;
  className?: string;
};

// Horizontal slices revealed on each frame of the glitch.
const SLICES = [
  "inset(0 0 85% 0)",
  "inset(45% 0 35% 0)",
  "inset(80% 0 4% 0)",
  "inset(12% 0 68% 0)",
  "inset(58% 0 22% 0)",
  "inset(30% 0 55% 0)",
  "inset(0 0 100% 0)",
];
const HIDDEN = "inset(0 0 100% 0)";

export function GlitchText({
  text,
  intensity = 6,
  hoverOnly = false,
  className = "",
}: GlitchTextProps) {
  const [hovered, setHovered] = useState(false);
  const active = !hoverOnly || hovered;
  const i = intensity;

  const layer = (offsets: number[], slices: string[], color: string, delay: number) => (
    <motion.span
      aria-hidden
      className="absolute inset-0"
      style={{ color, clipPath: HIDDEN }}
      animate={active ? { x: offsets, clipPath: slices } : { x: 0, clipPath: HIDDEN }}
      transition={
        active
          ? { duration: 0.5, delay, repeat: Infinity, repeatDelay: 1.4, ease: "linear" }
          : { duration: 0.1 }
      }
    >
      {text}
    </motion.span>
  );

  return (
    <span
      className={`relative inline-block ${className}`}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <span>{text}</span>
      {layer([0, -i, i, -i / 2, i / 2, -i, 0], SLICES, "#22d3ee", 0)}
      {layer([0, i, -i, i / 2, -i / 2, i, 0], [...SLICES].reverse(), "#f43f5e", 0.05)}
    </span>
  );
}
