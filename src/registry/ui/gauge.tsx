"use client";

import { motion, useSpring, useTransform } from "motion/react";
import { useEffect, useId } from "react";

type GaugeProps = {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  /** Text after the number, e.g. "%" or " km/h". */
  unit?: string;
  /** Width in pixels (height is about half). */
  size?: number;
  className?: string;
};

export function Gauge({ value, min = 0, max = 100, label, unit = "", size = 220, className = "" }: GaugeProps) {
  const gradientId = `gauge-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const clamped = Math.min(Math.max(value, min), max);

  // One spring drives the arc, the needle and the number so they stay in sync.
  const progress = useSpring(min, { stiffness: 70, damping: 16 });
  useEffect(() => {
    progress.set(clamped);
  }, [clamped, progress]);

  const stroke = 14;
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = r + stroke / 2;
  const length = Math.PI * r;

  const dashOffset = useTransform(progress, (v) => length * (1 - (v - min) / (max - min || 1)));
  const rotate = useTransform(progress, (v) => -90 + ((v - min) / (max - min || 1)) * 180);
  const display = useTransform(progress, (v) => `${Math.round(v)}${unit}`);
  // Round caps draw a dot even for a zero-length arc, so hide it at the minimum.
  const arcOpacity = useTransform(progress, (v) => (v - min > (max - min) * 0.004 ? 1 : 0));

  const arc = `M ${stroke / 2} ${cy} A ${r} ${r} 0 0 1 ${size - stroke / 2} ${cy}`;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: cy + 28 }}
      role="meter"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={clamped}
      aria-label={label}
    >
      <svg width={size} height={cy + stroke / 2} className="overflow-visible">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <path d={arc} fill="none" strokeWidth={stroke} strokeLinecap="round" className="stroke-zinc-100 dark:stroke-zinc-800" />
        <motion.path
          d={arc}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${length} ${length}`}
          style={{ strokeDashoffset: dashOffset, opacity: arcOpacity }}
        />
        {/* Tick marks. */}
        {Array.from({ length: 11 }, (_, i) => {
          const angle = Math.PI * (1 - i / 10);
          const inner = r - stroke / 2 - 6;
          const outer = inner - (i % 5 === 0 ? 8 : 4);
          return (
            <line
              key={i}
              x1={cx + Math.cos(angle) * inner}
              y1={cy - Math.sin(angle) * inner}
              x2={cx + Math.cos(angle) * outer}
              y2={cy - Math.sin(angle) * outer}
              strokeWidth={i % 5 === 0 ? 2 : 1.25}
              strokeLinecap="round"
              className="stroke-zinc-300 dark:stroke-zinc-600"
            />
          );
        })}
      </svg>

      {/* Needle, rotating around the arc's center. */}
      <motion.div
        className="absolute origin-bottom"
        style={{ left: cx - 2, top: cy - r + stroke + 14, width: 4, height: r - stroke - 14, rotate }}
      >
        <div className="mx-auto h-full w-1 rounded-full bg-zinc-900 dark:bg-white" style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
      </motion.div>
      <div className="absolute size-4 rounded-full border-[3px] border-zinc-900 bg-white dark:border-white dark:bg-zinc-950" style={{ left: cx - 8, top: cy - 8 }} />

      <div className="absolute inset-x-0 text-center" style={{ top: cy + 10 }}>
        <motion.div className="text-xl font-semibold tabular-nums text-zinc-900 dark:text-white">{display}</motion.div>
        {label && <div className="text-xs text-zinc-500">{label}</div>}
      </div>
    </div>
  );
}
