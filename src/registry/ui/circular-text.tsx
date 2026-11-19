"use client";

import { motion } from "motion/react";
import { useId, type ReactNode } from "react";

type CircularTextProps = {
  /** Text around the circle. End it with a separator like " • " for a clean loop. */
  text: string;
  /** Seconds per full rotation. */
  duration?: number;
  reverse?: boolean;
  /** Shown in the middle. */
  children?: ReactNode;
  /** Size and color, e.g. "size-32 text-zinc-900". */
  className?: string;
};

const RADIUS = 38;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function CircularText({
  text,
  duration = 14,
  reverse = false,
  children,
  className = "size-32 text-zinc-900 dark:text-white",
}: CircularTextProps) {
  const id = `circle-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;

  return (
    <div className={`relative grid place-items-center ${className}`}>
      <motion.svg
        viewBox="0 0 100 100"
        aria-label={text}
        className="absolute inset-0 size-full overflow-visible"
        animate={{ rotate: reverse ? -360 : 360 }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id={id} d={`M 50,50 m -${RADIUS},0 a ${RADIUS},${RADIUS} 0 1,1 ${RADIUS * 2},0 a ${RADIUS},${RADIUS} 0 1,1 -${RADIUS * 2},0`} />
        </defs>
        <text fill="currentColor" fontSize="9" fontWeight="600" style={{ textTransform: "uppercase" }}>
          {/* textLength spreads the letters evenly around the whole circle. */}
          <textPath href={`#${id}`} textLength={CIRCUMFERENCE - 2} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </motion.svg>
      {children && <div className="relative">{children}</div>}
    </div>
  );
}
