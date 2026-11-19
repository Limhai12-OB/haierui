"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type HoldButtonProps = {
  children: ReactNode;
  /** Seconds the button must be held. */
  holdDuration?: number;
  /** Called once the hold completes. */
  onConfirm?: () => void;
  /** Label shown briefly after confirming. */
  confirmedLabel?: ReactNode;
  className?: string;
};

export function HoldButton({
  children,
  holdDuration = 1.5,
  onConfirm,
  confirmedLabel = "Done!",
  className = "",
}: HoldButtonProps) {
  const progress = useMotionValue(0);
  // The filled layer is revealed left-to-right as the hold progresses.
  const clipPath = useTransform(progress, (p) => `inset(0 ${100 - p * 100}% 0 0)`);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [done, setDone] = useState(false);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  function start() {
    if (done) return;
    controls.current?.stop();
    controls.current = animate(progress, 1, {
      duration: holdDuration * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        setDone(true);
        onConfirm?.();
        resetTimer.current = setTimeout(() => {
          setDone(false);
          progress.set(0);
        }, 1800);
      },
    });
  }

  function cancel() {
    if (done) return;
    controls.current?.stop();
    controls.current = animate(progress, 0, { duration: 0.35, ease: "easeOut" });
  }

  function onKeyDown(e: KeyboardEvent) {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      start();
    }
  }

  function onKeyUp(e: KeyboardEvent) {
    if (e.key === " " || e.key === "Enter") cancel();
  }

  const label = done ? confirmedLabel : children;

  return (
    <motion.button
      type="button"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      whileTap={{ scale: 0.97 }}
      className={`relative touch-none select-none overflow-hidden rounded-xl bg-rose-500/10 px-6 py-3 text-sm font-semibold text-rose-600 ring-1 ring-rose-500/30 dark:text-rose-400 ${className}`}
    >
      <span className="sr-only">(press and hold)</span>
      <span aria-hidden>{label}</span>
      <motion.span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center bg-rose-500 text-white"
        style={{ clipPath }}
      >
        {label}
      </motion.span>
    </motion.button>
  );
}
