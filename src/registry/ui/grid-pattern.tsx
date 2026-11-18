"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type GridPatternProps = {
  children?: ReactNode;
  /** Size of each grid cell in pixels. */
  cellSize?: number;
  /** How many squares are lit at once. */
  count?: number;
  /** Milliseconds between lighting a new square. */
  interval?: number;
  className?: string;
};

type Square = { id: number; x: number; y: number };

export function GridPattern({
  children,
  cellSize = 40,
  count = 14,
  interval = 700,
  className = "",
}: GridPatternProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [squares, setSquares] = useState<Square[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let nextId = 0;

    // Reads the size on every tick, so it adapts to resizes with no observer.
    const tick = () => {
      const cols = Math.ceil(el.clientWidth / cellSize);
      const rows = Math.ceil(el.clientHeight / cellSize);
      if (!cols || !rows) return;
      const random = (): Square => ({
        id: nextId++,
        x: Math.floor(Math.random() * cols),
        y: Math.floor(Math.random() * rows),
      });
      // Fill up to `count`, then swap the oldest lit square for a new one.
      setSquares((prev) =>
        prev.length < count
          ? [...prev, ...Array.from({ length: count - prev.length }, random)]
          : [...prev.slice(1), random()],
      );
    };

    const first = setTimeout(tick, 50);
    const timer = setInterval(tick, interval);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [cellSize, count, interval]);

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <div
        ref={ref}
        aria-hidden
        className="absolute inset-0 -z-10 text-zinc-900/[0.08] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] dark:text-white/[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: `${cellSize}px ${cellSize}px`,
        }}
      >
        <AnimatePresence>
          {squares.map((s) => (
            <motion.div
              key={s.id}
              className="absolute bg-orange-500/25 dark:bg-orange-400/30"
              style={{ left: s.x * cellSize + 1, top: s.y * cellSize + 1, width: cellSize - 1, height: cellSize - 1 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
            />
          ))}
        </AnimatePresence>
      </div>
      {children}
    </div>
  );
}
