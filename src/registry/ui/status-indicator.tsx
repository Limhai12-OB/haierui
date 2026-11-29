"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Status = "online" | "away" | "busy" | "offline";

type StatusIndicatorProps = {
  status: Status;
  /** Text next to the dot. Defaults to the status name; pass null to hide it. */
  label?: ReactNode | null;
  /** Pulse rings around the dot. Offline never pulses. */
  pulse?: boolean;
  className?: string;
};

const config: Record<Status, { color: string; label: string }> = {
  online: { color: "#22c55e", label: "Online" },
  away: { color: "#f59e0b", label: "Away" },
  busy: { color: "#ef4444", label: "Busy" },
  offline: { color: "#a1a1aa", label: "Offline" },
};

/** A status dot with pulsing rings and a label that rolls over when the status changes. */
export function StatusIndicator({ status, label, pulse = true, className = "" }: StatusIndicatorProps) {
  const reduceMotion = useReducedMotion();
  const { color, label: defaultLabel } = config[status];
  const text = label === undefined ? defaultLabel : label;
  const showPulse = pulse && status !== "offline" && !reduceMotion;

  return (
    <span role="status" className={`inline-flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 ${className}`}>
      <span className="relative grid size-2.5 place-items-center">
        {showPulse &&
          [0, 1].map((ring) => (
            <motion.span
              key={`${status}-${ring}`}
              aria-hidden
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: color }}
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{ duration: 1.8, delay: ring * 0.9, ease: "easeOut", repeat: Infinity }}
            />
          ))}
        <motion.span className="relative size-2.5 rounded-full" initial={false} animate={{ backgroundColor: color }} transition={{ duration: 0.3 }} />
      </span>
      {text !== null && (
        <span className="relative inline-grid overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={status}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              {text}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
      {text === null && <span className="sr-only">{defaultLabel}</span>}
    </span>
  );
}
