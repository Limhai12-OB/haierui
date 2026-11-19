"use client";

import { motion, useMotionValue, useTransform } from "motion/react";
import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

type ComparisonSliderProps = {
  /** Shown on the left side. */
  before: ReactNode;
  /** Shown on the right side. */
  after: ReactNode;
  /** Starting divider position, 0–100. */
  defaultPosition?: number;
  beforeLabel?: string;
  afterLabel?: string;
  /** Set the size here, e.g. "aspect-video w-full". */
  className?: string;
};

export function ComparisonSlider({
  before,
  after,
  defaultPosition = 50,
  beforeLabel = "Before",
  afterLabel = "After",
  className = "aspect-video w-full",
}: ComparisonSliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const position = useMotionValue(defaultPosition);
  const [ariaValue, setAriaValue] = useState(defaultPosition);
  const clipPath = useTransform(position, (p) => `inset(0 ${100 - p}% 0 0)`);
  const left = useTransform(position, (p) => `${p}%`);

  function set(p: number) {
    const clamped = Math.min(100, Math.max(0, p));
    position.set(clamped);
    setAriaValue(Math.round(clamped));
  }

  function fromPointer(e: PointerEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) set(((e.clientX - rect.left) / rect.width) * 100);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") set(position.get() - step);
    else if (e.key === "ArrowRight") set(position.get() + step);
    else return;
    e.preventDefault();
  }

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Comparison position"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={ariaValue}
      onKeyDown={onKeyDown}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        dragging.current = true;
        fromPointer(e);
      }}
      onPointerMove={(e) => dragging.current && fromPointer(e)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      className={`group relative cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-orange-400/60 ${className}`}
    >
      <div className="absolute inset-0">{after}</div>
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        {before}
      </motion.div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
        {afterLabel}
      </span>

      <motion.div className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.3)]" style={{ left }}>
        <div
          className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-zinc-900 shadow-lg transition-transform duration-200 group-hover:scale-110 group-active:scale-95"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
