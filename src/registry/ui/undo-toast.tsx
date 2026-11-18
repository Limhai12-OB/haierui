"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

type UndoToastProps = {
  open: boolean;
  message: ReactNode;
  /** Called when the user clicks Undo. */
  onUndo: () => void;
  /** Called when the countdown runs out without an undo. */
  onExpire: () => void;
  /** Milliseconds before it expires. */
  duration?: number;
  className?: string;
};

export function UndoToast({ open, className = "", ...props }: UndoToastProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 py-2 pl-2 pr-2 text-sm text-zinc-900 dark:text-white shadow-2xl shadow-zinc-900/15 dark:shadow-black/50 ${className}`}
        >
          <UndoToastBody {...props} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function UndoToastBody({
  message,
  onUndo,
  onExpire,
  duration = 5000,
}: Omit<UndoToastProps, "open" | "className">) {
  const progress = useMotionValue(1);
  const seconds = useTransform(progress, (p) => Math.ceil((p * duration) / 1000));

  const onExpireRef = useRef(onExpire);
  useEffect(() => {
    onExpireRef.current = onExpire;
  });

  // Mounted fresh every time the toast opens, so the countdown restarts.
  useEffect(() => {
    const controls = animate(progress, 0, {
      duration: duration / 1000,
      ease: "linear",
      onComplete: () => onExpireRef.current(),
    });
    return () => controls.stop();
  }, [progress, duration]);

  return (
    <>
      <span className="relative grid size-8 shrink-0 place-items-center">
        <svg viewBox="0 0 32 32" className="absolute inset-0 -rotate-90">
          <circle cx="16" cy="16" r="13" fill="none" className="stroke-zinc-900/10 dark:stroke-white/10" strokeWidth="2.5" />
          <motion.circle
            cx="16"
            cy="16"
            r="13"
            fill="none"
            stroke="#fb923c"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: progress }}
          />
        </svg>
        <motion.span className="text-xs font-semibold tabular-nums">{seconds}</motion.span>
      </span>
      <span className="pr-2">{message}</span>
      <button
        type="button"
        onClick={onUndo}
        className="rounded-lg bg-zinc-900/[0.06] dark:bg-white/10 px-3 py-1.5 text-xs font-semibold text-orange-600 dark:text-orange-300 transition hover:bg-zinc-900/10 dark:hover:bg-white/15"
      >
        Undo
      </button>
    </>
  );
}
