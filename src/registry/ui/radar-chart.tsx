"use client";

import { motion } from "motion/react";
import { useState } from "react";

type RadarSeries = { name: string; values: number[]; color: string };

type RadarChartProps = {
  /** One label per spoke. */
  axes: string[];
  /** Each series needs one value per axis. */
  series: RadarSeries[];
  /** Value at the outer ring. Defaults to the largest value. */
  max?: number;
  /** Number of rings. */
  levels?: number;
  /** Width and height in pixels. */
  size?: number;
  className?: string;
};

/** Shapes grow out from the center. Hover a legend item to focus its series. */
export function RadarChart({ axes, series, max, levels = 4, size = 280, className = "" }: RadarChartProps) {
  const [focused, setFocused] = useState<number | null>(null);
  const top = max ?? Math.max(1, ...series.flatMap((s) => s.values));
  const center = size / 2;
  const radius = size / 2 - 40;
  const count = axes.length;

  const point = (index: number, value: number) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
    const r = (Math.max(0, value) / top) * radius;
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)] as const;
  };
  const polygon = (values: number[]) => values.map((v, i) => point(i, v).join(",")).join(" ");

  return (
    <figure className={`inline-flex flex-col items-center gap-4 ${className}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Radar chart of ${axes.join(", ")}`} className="overflow-visible">
        {/* Rings and spokes */}
        <g className="text-zinc-200 dark:text-zinc-800" stroke="currentColor" fill="none">
          {Array.from({ length: levels }, (_, l) => (
            <polygon key={l} points={polygon(axes.map(() => (top * (l + 1)) / levels))} />
          ))}
          {axes.map((_, i) => {
            const [x, y] = point(i, top);
            return <line key={i} x1={center} y1={center} x2={x} y2={y} />;
          })}
        </g>

        {/* Axis labels */}
        {axes.map((label, i) => {
          const [x, y] = point(i, top * 1.16);
          const cos = Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / count);
          return (
            <text
              key={label}
              x={x}
              y={y}
              dominantBaseline="middle"
              textAnchor={Math.abs(cos) < 0.1 ? "middle" : cos > 0 ? "start" : "end"}
              className="fill-zinc-500 text-[11px] font-medium dark:fill-zinc-400"
            >
              {label}
            </text>
          );
        })}

        {/* Series */}
        {series.map((s, si) => {
          const dim = focused !== null && focused !== si;
          return (
            <motion.g
              key={s.name}
              style={{ transformOrigin: `${center}px ${center}px` }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: dim ? 0.15 : 1 }}
              transition={{
                scale: { type: "spring", stiffness: 120, damping: 14, delay: si * 0.15 },
                opacity: { duration: 0.2 },
              }}
            >
              <polygon points={polygon(s.values)} fill={s.color} fillOpacity={0.18} stroke={s.color} strokeWidth={2} strokeLinejoin="round" />
              {s.values.map((v, i) => {
                const [x, y] = point(i, v);
                return (
                  <circle key={i} cx={x} cy={y} r={3.5} fill={s.color} className="stroke-white dark:stroke-zinc-950" strokeWidth={1.5}>
                    <title>{`${s.name} · ${axes[i]}: ${v}`}</title>
                  </circle>
                );
              })}
            </motion.g>
          );
        })}
      </svg>

      <figcaption className="flex flex-wrap justify-center gap-2" onMouseLeave={() => setFocused(null)}>
        {series.map((s, si) => (
          <button
            key={s.name}
            type="button"
            onMouseEnter={() => setFocused(si)}
            onFocus={() => setFocused(si)}
            onBlur={() => setFocused(null)}
            className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm transition-opacity ${
              focused !== null && focused !== si ? "opacity-40" : ""
            } text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/10`}
          >
            <span className="size-2.5 rounded-full" style={{ background: s.color }} />
            {s.name}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
