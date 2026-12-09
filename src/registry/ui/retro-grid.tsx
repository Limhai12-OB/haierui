"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RetroGridProps = {
  /** Content shown over the grid. */
  children?: ReactNode;
  /** Size of a grid cell in pixels, before perspective. */
  cellSize?: number;
  /** Tilt of the floor in degrees. Higher looks flatter. */
  angle?: number;
  /** Seconds for the grid to scroll one cell toward you. */
  speed?: number;
  /** Classes for the container. Grid lines use the current text color. */
  className?: string;
};

/** A synthwave floor of grid lines rolling toward the viewer and fading into the horizon. */
export function RetroGrid({ children, cellSize = 48, angle = 65, speed = 1.2, className = "" }: RetroGridProps) {
  const reduceMotion = useReducedMotion();
  const lines = `linear-gradient(to right, currentColor 1px, transparent 0), linear-gradient(to bottom, currentColor 1px, transparent 0)`;

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      {/* The mask fades the far end of the floor into the horizon. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [perspective:220px]"
        style={{ maskImage: "linear-gradient(to top, black 10%, transparent 75%)" }}
      >
        <div className="absolute inset-0 opacity-60" style={{ transform: `rotateX(${angle}deg)`, transformOrigin: "50% 100%" }}>
          <motion.div
            className="absolute -inset-x-1/2 -top-[300%] bottom-0"
            style={{ backgroundImage: lines, backgroundSize: `${cellSize}px ${cellSize}px` }}
            initial={{ backgroundPositionY: "0px" }}
            animate={reduceMotion ? undefined : { backgroundPositionY: `${cellSize}px` }}
            transition={{ duration: speed, ease: "linear", repeat: Infinity }}
          />
        </div>
      </div>
      {children}
    </div>
  );
}
