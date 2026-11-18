"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type AuroraBackgroundProps = {
  children?: ReactNode;
  /** Colors of the drifting light blobs. */
  colors?: string[];
  /** Speed multiplier. 2 = twice as fast. */
  speed?: number;
  className?: string;
};

const DEFAULT_COLORS = ["#f97316", "#e11d48", "#a855f7", "#06b6d4"];

export function AuroraBackground({
  children,
  colors = DEFAULT_COLORS,
  speed = 1,
  className = "",
}: AuroraBackgroundProps) {
  return (
    <div className={`relative isolate overflow-hidden bg-white dark:bg-zinc-950 ${className}`}>
      <div aria-hidden className="absolute inset-0 -z-10 blur-3xl saturate-150">
        {colors.map((color, i) => (
          <motion.div
            key={`${color}-${i}`}
            className="absolute aspect-square w-[55%] rounded-full opacity-40 mix-blend-multiply dark:opacity-50 dark:mix-blend-screen"
            style={{
              background: color,
              left: `${(i * 27) % 60}%`,
              top: `${(i * 41) % 55 - 10}%`,
            }}
            animate={{
              x: ["0%", "35%", "-25%", "0%"],
              y: ["0%", "-25%", "25%", "0%"],
              scale: [1, 1.25, 0.9, 1],
            }}
            transition={{
              duration: (16 + i * 4) / speed,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      {/* Vignette keeps the edges dark so content stays readable. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(255,255,255,0.85))] dark:bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(9,9,11,0.85))]"
      />
      {children}
    </div>
  );
}
