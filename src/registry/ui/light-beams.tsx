"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type LightBeamsProps = {
  /** Content shown over the beams. */
  children?: ReactNode;
  /** Number of vertical beams. */
  count?: number;
  /** Shortest and longest seconds for a beam to fall. */
  speed?: [number, number];
  /** Classes for the container. Beams use the current text color. */
  className?: string;
};

// Deterministic pseudo-random numbers so server and client render the same beams.
function seeded(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Thin vertical rails with glowing streaks of light falling down them. */
export function LightBeams({ children, count = 12, speed = [3, 7], className = "" }: LightBeamsProps) {
  const reduceMotion = useReducedMotion();
  const beams = Array.from({ length: count }, (_, i) => ({
    left: ((i + 0.5) / count) * 100 + (seeded(i) - 0.5) * (60 / count),
    duration: speed[0] + seeded(i + 100) * (speed[1] - speed[0]),
    delay: seeded(i + 200) * speed[1],
    length: 60 + seeded(i + 300) * 80,
  }));

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {beams.map((beam, i) => (
          <div key={i} className="absolute inset-y-0 w-px bg-current/10" style={{ left: `${beam.left}%` }}>
            {!reduceMotion && (
              <motion.span
                className="absolute left-0 w-px"
                style={{
                  height: beam.length,
                  background: "linear-gradient(to bottom, transparent, currentColor)",
                  boxShadow: "0 0 8px currentColor",
                }}
                initial={{ top: "-30%" }}
                animate={{ top: "110%" }}
                transition={{ duration: beam.duration, delay: beam.delay, ease: "linear", repeat: Infinity, repeatDelay: beam.delay / 2 }}
              />
            )}
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}
