"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Orbit = {
  /** Distance from the center in pixels. */
  radius: number;
  items: ReactNode[];
  /** Seconds per full orbit. */
  duration?: number;
  reverse?: boolean;
};

type OrbitingCirclesProps = {
  orbits: Orbit[];
  center?: ReactNode;
  /** Draw the circular paths. */
  showPaths?: boolean;
  className?: string;
};

export function OrbitingCircles({ orbits, center, showPaths = true, className = "" }: OrbitingCirclesProps) {
  const size = Math.max(...orbits.map((o) => o.radius)) * 2 + 64;

  return (
    <div className={`relative grid place-items-center ${className}`} style={{ width: size, height: size }}>
      {orbits.map((orbit, o) => {
        const duration = orbit.duration ?? 20;
        const turn = orbit.reverse ? -360 : 360;
        const spin = { duration, repeat: Infinity, ease: "linear" } as const;
        return (
          <motion.div
            key={o}
            className="absolute rounded-full"
            style={{ width: orbit.radius * 2, height: orbit.radius * 2 }}
            animate={{ rotate: turn }}
            transition={spin}
          >
            {showPaths && (
              <div className="absolute inset-0 rounded-full border border-dashed border-zinc-300 dark:border-white/15" />
            )}
            {orbit.items.map((item, i) => {
              const angle = (360 / orbit.items.length) * i;
              return (
                <div
                  key={i}
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `rotate(${angle}deg) translateX(${orbit.radius}px) rotate(${-angle}deg) translate(-50%, -50%)` }}
                >
                  {/* Counter-rotate so items stay upright while orbiting. */}
                  <motion.div animate={{ rotate: -turn }} transition={spin}>
                    {item}
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        );
      })}
      {center && <div className="relative z-10">{center}</div>}
    </div>
  );
}
