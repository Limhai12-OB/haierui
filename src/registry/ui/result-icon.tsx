"use client";

import { motion, useReducedMotion } from "motion/react";

type Variant = "success" | "error" | "warning" | "info";

type ResultIconProps = {
  variant?: Variant;
  /** Diameter in pixels. */
  size?: number;
  /** Accessible name. Defaults to the variant. */
  label?: string;
  className?: string;
};

const config: Record<Variant, { color: string; paths: string[]; label: string }> = {
  success: { color: "#22c55e", paths: ["M15 25l7 7 13-14"], label: "Success" },
  error: { color: "#ef4444", paths: ["M17 17l16 16", "M33 17L17 33"], label: "Error" },
  warning: { color: "#f59e0b", paths: ["M25 14v13", "M25 34v0.5"], label: "Warning" },
  info: { color: "#3b82f6", paths: ["M25 16v0.5", "M25 23v12"], label: "Info" },
};

/** A result badge that draws its ring, pops, then sketches its check, cross or mark. Remount it with a new key to replay. */
export function ResultIcon({ variant = "success", size = 64, label, className = "" }: ResultIconProps) {
  const reduceMotion = useReducedMotion();
  const { color, paths, label: defaultLabel } = config[variant];
  const draw = reduceMotion ? { duration: 0 } : undefined;

  return (
    <motion.svg
      key={variant}
      viewBox="0 0 50 50"
      width={size}
      height={size}
      role="img"
      aria-label={label ?? defaultLabel}
      className={className}
      initial={reduceMotion ? false : { scale: 0.6 }}
      animate={reduceMotion ? undefined : { scale: [0.6, 1.08, 1] }}
      transition={{ duration: 0.5, times: [0, 0.6, 1], delay: 0.35 }}
    >
      <motion.circle
        cx={25}
        cy={25}
        r={22}
        fill={color}
        initial={{ fillOpacity: 0 }}
        animate={{ fillOpacity: 0.12 }}
        transition={draw ?? { duration: 0.3, delay: 0.35 }}
      />
      <motion.circle
        cx={25}
        cy={25}
        r={22}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        style={{ rotate: -90, transformOrigin: "center" }}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={draw ?? { duration: 0.45, ease: "easeInOut" }}
      />
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={draw ?? { duration: 0.3, delay: 0.55 + i * 0.15, ease: "easeOut" }}
        />
      ))}
    </motion.svg>
  );
}
