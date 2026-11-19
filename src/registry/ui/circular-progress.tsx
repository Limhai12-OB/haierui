"use client";

import { motion, useSpring, useTransform } from "motion/react";
import { useEffect, useId } from "react";

type CircularProgressProps = {
  /** Progress from 0 to 100. */
  value: number;
  /** Diameter in pixels. */
  size?: number;
  strokeWidth?: number;
  /** Show the percentage in the middle. */
  showValue?: boolean;
  label?: string;
  className?: string;
};

export function CircularProgress({
  value,
  size = 128,
  strokeWidth = 10,
  showValue = true,
  label = "Progress",
  className = "",
}: CircularProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const gradientId = `progress-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const progress = useSpring(0, { stiffness: 60, damping: 18 });
  const pathLength = useTransform(progress, (v) => v / 100);
  const text = useTransform(progress, (v) => `${Math.round(v)}%`);
  // Hide the rounded line cap while the value is ~0, or it shows as a dot.
  const arcOpacity = useTransform(progress, (v) => (v > 0.5 ? 1 : 0));
  const r = (100 - strokeWidth) / 2;

  useEffect(() => {
    progress.set(clamped);
  }, [clamped, progress]);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      className={`relative grid place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth={strokeWidth} className="stroke-zinc-200 dark:stroke-zinc-800" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ pathLength, opacity: arcOpacity }}
        />
      </svg>
      {showValue && (
        <motion.span className="relative text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">{text}</motion.span>
      )}
    </div>
  );
}
