"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

type ElasticSliderProps = {
  min?: number;
  max?: number;
  step?: number;
  /** Controlled value. Leave undefined to let the slider manage itself. */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  label?: string;
  className?: string;
};

const MAX_STRETCH = 50;

// Rubber-band: the further you pull, the less extra stretch you get.
const decay = (distance: number) => MAX_STRETCH * (1 - Math.exp(-distance / MAX_STRETCH));

export function ElasticSlider({
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = 50,
  onChange,
  leftIcon,
  rightIcon,
  label = "Value",
  className = "",
}: ElasticSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const [side, setSide] = useState<"left" | "right">("right");
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const overflow = useMotionValue(0);

  const scaleX = useTransform(overflow, (o) => 1 + o / (trackRef.current?.offsetWidth || 200));
  const scaleY = useTransform(overflow, [0, MAX_STRETCH], [1, 0.7]);
  // Icons get nudged outward on the side being stretched.
  const pullLeft = useTransform(overflow, (o) => -o * 0.6);
  const pullRight = useTransform(overflow, (o) => o * 0.6);

  function commit(next: number) {
    const clamped = Math.min(max, Math.max(min, Math.round(next / step) * step));
    if (value === undefined) setInternal(clamped);
    onChange?.(clamped);
  }

  function update(clientX: number) {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    commit(min + ((clientX - rect.left) / rect.width) * (max - min));
    if (clientX < rect.left) {
      setSide("left");
      overflow.jump(decay(rect.left - clientX));
    } else if (clientX > rect.right) {
      setSide("right");
      overflow.jump(decay(clientX - rect.right));
    } else {
      overflow.jump(0);
    }
  }

  function release() {
    dragging.current = false;
    animate(overflow, 0, { type: "spring", bounce: 0.55, duration: 0.6 });
  }

  function handleKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") commit(current + step);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") commit(current - step);
    else if (e.key === "Home") commit(min);
    else if (e.key === "End") commit(max);
    else return;
    e.preventDefault();
  }

  const percent = ((current - min) / (max - min)) * 100;

  return (
    <div className={`flex w-full max-w-xs flex-col items-center gap-2 ${className}`}>
      <div className="flex w-full items-center gap-3 text-zinc-500 dark:text-zinc-400">
        {leftIcon && <motion.span style={{ x: side === "left" ? pullLeft : 0 }}>{leftIcon}</motion.span>}
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          onKeyDown={handleKey}
          onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            dragging.current = true;
            update(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && update(e.clientX)}
          onPointerUp={release}
          onPointerCancel={release}
          className="group relative flex h-7 flex-1 cursor-grab touch-none items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-orange-400/60 active:cursor-grabbing"
        >
          <motion.div
            style={{ scaleX, scaleY, transformOrigin: side === "left" ? "right" : "left" }}
            className="relative h-2 w-full overflow-hidden rounded-full bg-zinc-200 transition-[height] duration-200 group-hover:h-3 group-active:h-3 dark:bg-zinc-800"
          >
            <div className="absolute inset-y-0 left-0 bg-zinc-900 dark:bg-white" style={{ width: `${percent}%` }} />
          </motion.div>
        </div>
        {rightIcon && <motion.span style={{ x: side === "right" ? pullRight : 0 }}>{rightIcon}</motion.span>}
      </div>
      <span className="text-sm font-medium tabular-nums text-zinc-500 dark:text-zinc-400">{current}</span>
    </div>
  );
}
