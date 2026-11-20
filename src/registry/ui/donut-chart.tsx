"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Slice = {
  label: string;
  value: number;
  /** Any CSS color. */
  color: string;
};

type DonutChartProps = {
  data: Slice[];
  /** Diameter in pixels. */
  size?: number;
  /** Ring thickness in pixels. */
  thickness?: number;
  /** Shown in the middle when nothing is hovered. */
  centerLabel?: string;
  /** Format numbers in the middle and the legend. */
  format?: (value: number) => string;
  className?: string;
};

const GAP = 0.012; // fraction of the ring left empty between slices

export function DonutChart({
  data,
  size = 200,
  thickness = 22,
  centerLabel = "Total",
  format = (v) => v.toLocaleString("en-US"),
  className = "",
}: DonutChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const radius = (size - thickness - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const fractions = data.map((d) => d.value / total);
  const starts = fractions.map((_, i) => fractions.slice(0, i).reduce((sum, f) => sum + f, 0));
  const shown = active === null ? { label: centerLabel, value: total } : data[active];

  return (
    <div className={`flex flex-col items-center gap-5 ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={thickness} className="stroke-zinc-100 dark:stroke-zinc-800/70" />
          {data.map((d, i) => {
            const length = Math.max(fractions[i] - GAP, 0) * circumference;
            return (
              <motion.circle
                key={d.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={d.color}
                strokeLinecap="butt"
                strokeDashoffset={-starts[i] * circumference}
                initial={{ strokeDasharray: `0 ${circumference}`, strokeWidth: thickness }}
                whileInView={{ strokeDasharray: `${length} ${circumference}` }}
                viewport={{ once: true }}
                animate={{ strokeWidth: active === i ? thickness + 8 : thickness, opacity: active === null || active === i ? 1 : 0.35 }}
                transition={{
                  strokeDasharray: { duration: 0.7, delay: 0.15 + i * 0.12, ease: "easeOut" },
                  default: { type: "spring", stiffness: 400, damping: 30 },
                }}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                className="cursor-pointer"
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={shown.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
            >
              <div className="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-white">{format(shown.value)}</div>
              <div className="text-xs text-zinc-500">{shown.label}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        {data.map((d, i) => (
          <li key={d.label}>
            <button
              type="button"
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`flex items-center gap-1.5 rounded text-xs transition-opacity ${active === null || active === i ? "opacity-100" : "opacity-40"}`}
            >
              <span className="size-2.5 rounded-full" style={{ background: d.color }} />
              <span className="text-zinc-700 dark:text-zinc-300">{d.label}</span>
              <span className="tabular-nums text-zinc-500">{Math.round(fractions[i] * 100)}%</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
