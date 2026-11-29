"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type FloatingBubblesProps = {
  /** Content shown over the bubbles. */
  children?: ReactNode;
  /** Number of bubbles. */
  count?: number;
  /** Bubble colors, picked in turn. */
  colors?: string[];
  /** Smallest and largest diameter in pixels. */
  size?: [number, number];
  className?: string;
};

// Deterministic pseudo-random numbers so server and client render the same bubbles.
function seeded(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Soft, glassy bubbles that drift upward and sway from side to side. */
export function FloatingBubbles({
  children,
  count = 18,
  colors = ["#fb923c", "#f472b6", "#facc15"],
  size = [10, 48],
  className = "",
}: FloatingBubblesProps) {
  const reduceMotion = useReducedMotion();
  const bubbles = Array.from({ length: count }, (_, i) => ({
    diameter: size[0] + seeded(i) * (size[1] - size[0]),
    left: seeded(i + 50) * 100,
    top: seeded(i + 150) * 100,
    duration: 9 + seeded(i + 100) * 9,
    delay: -seeded(i + 200) * 18,
    sway: 8 + seeded(i + 250) * 18,
    color: colors[i % colors.length],
  }));

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {bubbles.map((b, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full opacity-40 dark:opacity-30"
            style={{
              width: b.diameter,
              height: b.diameter,
              left: `${b.left}%`,
              top: reduceMotion ? `${b.top}%` : undefined,
              marginLeft: -b.diameter / 2,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), ${b.color} 55%)`,
              boxShadow: `inset 0 0 ${b.diameter / 4}px rgba(255,255,255,0.5)`,
            }}
            animate={reduceMotion ? undefined : { top: ["110%", "-15%"], x: [0, b.sway, -b.sway, 0] }}
            transition={{
              top: { duration: b.duration, delay: b.delay, ease: "linear", repeat: Infinity },
              x: { duration: b.duration / 3, ease: "easeInOut", repeat: Infinity },
            }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
