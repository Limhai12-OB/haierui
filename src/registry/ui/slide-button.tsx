"use client";

import { animate, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { useEffect, useRef, useState } from "react";

type SlideButtonProps = {
  label?: string;
  completeLabel?: string;
  onComplete?: () => void;
  /** Milliseconds before it slides back. 0 keeps it confirmed. */
  resetAfter?: number;
  className?: string;
};

const HANDLE = 48;
const PADDING = 4;

/** Drag the handle all the way across to confirm. Enter or Space also works. */
export function SlideButton({
  label = "Slide to confirm",
  completeLabel = "Confirmed",
  onComplete,
  resetAfter = 2200,
  className = "",
}: SlideButtonProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const [done, setDone] = useState(false);
  const x = useMotionValue(0);
  const maxValue = useMotionValue(1);
  const labelOpacity = useTransform([x, maxValue], ([v, m]: number[]) => 1 - Math.min(1, v / (m * 0.6)));
  const fillWidth = useTransform(x, (v) => v + HANDLE + PADDING * 2);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => {
      const next = track.clientWidth - HANDLE - PADDING * 2;
      setMax(next);
      maxValue.set(next);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [maxValue]);

  useEffect(() => {
    if (!done || resetAfter <= 0) return;
    const timer = setTimeout(() => {
      setDone(false);
      animate(x, 0, { type: "spring", stiffness: 400, damping: 35 });
    }, resetAfter);
    return () => clearTimeout(timer);
  }, [done, resetAfter, x]);

  function complete() {
    if (done) return;
    setDone(true);
    animate(x, max, { type: "spring", stiffness: 500, damping: 40 });
    onComplete?.();
  }

  function onDragEnd(_: unknown, info: PanInfo) {
    if (x.get() > max * 0.85 || info.velocity.x > 900) complete();
    else animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
  }

  return (
    <div
      ref={trackRef}
      className={`relative h-14 w-72 select-none overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800 ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ width: fillWidth }}
        className={`absolute inset-y-0 left-0 rounded-full transition-colors ${done ? "bg-emerald-500" : "bg-orange-500/15"}`}
      />
      <motion.span
        aria-hidden
        style={{ opacity: labelOpacity }}
        className="absolute inset-0 grid place-items-center pl-10 text-sm font-medium text-zinc-500 dark:text-zinc-400"
      >
        {label}
      </motion.span>
      <motion.span
        aria-hidden
        initial={false}
        animate={{ opacity: done ? 1 : 0, y: done ? 0 : 8 }}
        className="absolute inset-0 grid place-items-center pr-10 text-sm font-semibold text-white"
      >
        {completeLabel}
      </motion.span>
      <motion.button
        type="button"
        aria-label={done ? completeLabel : label}
        aria-pressed={done}
        drag={done ? false : "x"}
        dragConstraints={{ left: 0, right: max }}
        dragElastic={0}
        dragMomentum={false}
        onDragEnd={onDragEnd}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            complete();
          }
        }}
        whileTap={{ scale: 0.95 }}
        style={{ x, width: HANDLE, height: HANDLE, top: PADDING, left: PADDING }}
        className={`absolute grid cursor-grab place-items-center rounded-full shadow-md outline-none ring-orange-500/50 focus-visible:ring-4 active:cursor-grabbing ${
          done ? "bg-white text-emerald-600" : "bg-orange-500 text-white"
        }`}
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {done ? <path d="M5 12.5l4.5 4.5L19 7" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
        </svg>
      </motion.button>
    </div>
  );
}
