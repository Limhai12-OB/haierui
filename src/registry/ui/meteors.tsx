"use client";

import { motion } from "motion/react";
import { useMemo } from "react";

type MeteorsProps = {
  /** How many meteors. */
  count?: number;
  /** Angle of travel in degrees below the horizon (moving left). */
  angle?: number;
  className?: string;
};

// Deterministic pseudo-random so server and client render the same meteors.
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Meteors({ count = 18, angle = 35, className = "" }: MeteorsProps) {
  const rad = (angle * Math.PI) / 180;
  const travel = 900;
  const dx = -Math.cos(rad) * travel;
  const dy = Math.sin(rad) * travel;

  const meteors = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        // Rounded so server and browser print identical styles (no hydration mismatch).
        left: Math.round(seeded(i, 1) * 1300) / 10,
        top: Math.round(seeded(i, 2) * 500) / 10 - 15,
        delay: seeded(i, 3) * 6,
        duration: 2.5 + seeded(i, 4) * 3.5,
      })),
    [count],
  );

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {meteors.map((m) => (
        <motion.span
          key={m.id}
          className="absolute size-0.5 rounded-full bg-zinc-500 shadow-[0_0_6px_2px_rgba(113,113,122,0.4)] dark:bg-white dark:shadow-[0_0_6px_2px_rgba(255,255,255,0.6)]"
          style={{ left: `${m.left}%`, top: `${m.top}%` }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: dx, y: dy, opacity: [0, 1, 1, 0] }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            repeatDelay: 1 + m.delay / 2,
            ease: "linear",
          }}
        >
          {/* Tail points back the way the meteor came. */}
          <span
            className="absolute left-0 top-1/2 h-px w-24 origin-left bg-gradient-to-r from-zinc-500/70 to-transparent dark:from-white/70"
            style={{ transform: `translateY(-50%) rotate(${-angle}deg)` }}
          />
        </motion.span>
      ))}
    </div>
  );
}
