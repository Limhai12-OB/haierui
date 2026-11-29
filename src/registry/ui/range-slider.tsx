"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Range = [number, number];

type RangeSliderProps = {
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: Range;
  onChange?: (value: Range) => void;
  /** Formats the numbers in the bubbles and for screen readers. */
  formatValue?: (value: number) => string;
  /** Accessible names for the two thumbs. */
  labels?: [string, string];
  className?: string;
};

/** A slider with two thumbs for picking a range. Bubbles show the values while you drag. */
export function RangeSlider({
  min = 0,
  max = 100,
  step = 1,
  defaultValue = [20, 80],
  onChange,
  formatValue = String,
  labels = ["Minimum", "Maximum"],
  className = "",
}: RangeSliderProps) {
  const [values, setValues] = useState<Range>(defaultValue);
  const [dragging, setDragging] = useState<0 | 1 | null>(null);
  const [focused, setFocused] = useState<0 | 1 | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLDivElement | null)[]>([]);

  const decimals = (String(step).split(".")[1] ?? "").length;
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  const snap = (v: number) => Number(clamp(Math.round((v - min) / step) * step + min).toFixed(decimals));
  const percent = (v: number) => ((v - min) / (max - min)) * 100;

  function update(index: 0 | 1, raw: number) {
    const v = snap(raw);
    const next: Range = index === 0 ? [Math.min(v, values[1]), values[1]] : [values[0], Math.max(v, values[0])];
    if (next[0] === values[0] && next[1] === values[1]) return;
    setValues(next);
    onChange?.(next);
  }

  function valueAt(clientX: number) {
    const rect = trackRef.current!.getBoundingClientRect();
    return min + ((clientX - rect.left) / rect.width) * (max - min);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    const v = valueAt(e.clientX);
    // Grab the nearer thumb; when they overlap, pick by direction.
    const d0 = Math.abs(v - values[0]);
    const d1 = Math.abs(v - values[1]);
    const index: 0 | 1 = d0 < d1 || (d0 === d1 && v < values[0]) ? 0 : 1;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(index);
    thumbRefs.current[index]?.focus();
    update(index, v);
  }

  function onKeyDown(index: 0 | 1, e: KeyboardEvent) {
    const big = Math.max(step, (max - min) / 10);
    const keys: Record<string, number> = {
      ArrowLeft: values[index] - step,
      ArrowDown: values[index] - step,
      ArrowRight: values[index] + step,
      ArrowUp: values[index] + step,
      PageDown: values[index] - big,
      PageUp: values[index] + big,
      Home: min,
      End: max,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    update(index, keys[e.key]);
  }

  return (
    <div className={`w-full py-8 ${className}`}>
      <div
        ref={trackRef}
        className="relative h-2 cursor-pointer touch-none rounded-full bg-zinc-200 dark:bg-white/10"
        onPointerDown={onPointerDown}
        onPointerMove={(e) => dragging !== null && update(dragging, valueAt(e.clientX))}
        onPointerUp={() => setDragging(null)}
        onPointerCancel={() => setDragging(null)}
      >
        <div
          className="absolute inset-y-0 rounded-full bg-gradient-to-r from-orange-500 to-pink-500"
          style={{ left: `${percent(values[0])}%`, right: `${100 - percent(values[1])}%` }}
        />
        {([0, 1] as const).map((index) => {
          const showBubble = dragging === index || focused === index;
          return (
            <div
              key={index}
              ref={(el) => {
                thumbRefs.current[index] = el;
              }}
              role="slider"
              tabIndex={0}
              aria-label={labels[index]}
              aria-valuemin={index === 0 ? min : values[0]}
              aria-valuemax={index === 0 ? values[1] : max}
              aria-valuenow={values[index]}
              aria-valuetext={formatValue(values[index])}
              onKeyDown={(e) => onKeyDown(index, e)}
              onFocus={() => setFocused(index)}
              onBlur={() => setFocused(null)}
              className="absolute top-1/2 outline-none"
              style={{ left: `${percent(values[index])}%`, zIndex: dragging === index ? 2 : 1 }}
            >
              <motion.span
                className="block size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-orange-500 shadow-md dark:border-zinc-900"
                animate={{ scale: dragging === index ? 1.25 : 1, boxShadow: focused === index ? "0 0 0 6px rgba(249,115,22,0.25)" : "0 1px 3px rgba(0,0,0,0.2)" }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
              <AnimatePresence>
                {showBubble && (
                  <motion.span
                    aria-hidden
                    className="absolute bottom-4 left-0 whitespace-nowrap rounded-md bg-zinc-900 px-2 py-1 text-xs font-medium tabular-nums text-white dark:bg-white dark:text-zinc-900"
                    style={{ x: "-50%" }}
                    initial={{ opacity: 0, y: 6, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                  >
                    {formatValue(values[index])}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
