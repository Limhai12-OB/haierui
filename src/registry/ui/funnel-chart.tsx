"use client";

import { motion } from "motion/react";
import { useState } from "react";

type Stage = { label: string; value: number };

type FunnelChartProps = {
  data: Stage[];
  /** Color of the widest stage. Later stages fade toward `toColor`. */
  fromColor?: string;
  toColor?: string;
  /** Formats the numbers next to each stage. */
  formatValue?: (value: number) => string;
  className?: string;
};

/** A conversion funnel whose bars grow in turn, showing the drop-off between each step. */
export function FunnelChart({
  data,
  fromColor = "#f97316",
  toColor = "#ec4899",
  formatValue = (v) => v.toLocaleString(),
  className = "",
}: FunnelChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <ol className={`w-full space-y-1.5 ${className}`}>
      {data.map((stage, i) => {
        const share = stage.value / max;
        const fromPrevious = i > 0 && data[i - 1].value ? stage.value / data[i - 1].value : null;
        const mix = data.length > 1 ? (i / (data.length - 1)) * 100 : 0;
        const dimmed = hovered !== null && hovered !== i;
        return (
          <li
            key={stage.label}
            className={`grid grid-cols-[6.5rem_1fr] items-center gap-3 text-sm transition-opacity duration-200 sm:grid-cols-[8rem_1fr] ${dimmed ? "opacity-40" : ""}`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="min-w-0">
              <p className="truncate font-medium text-zinc-900 dark:text-white">{stage.label}</p>
              <p className="text-xs tabular-nums text-zinc-500">
                {formatValue(stage.value)}
                {fromPrevious !== null && <span className="ml-1.5 text-zinc-400">· {Math.round(fromPrevious * 100)}%</span>}
              </p>
            </div>
            <div className="flex h-10 justify-center">
              <motion.div
                className="relative flex h-full items-center justify-center rounded-lg text-xs font-semibold tabular-nums text-white"
                style={{ backgroundColor: `color-mix(in oklab, ${fromColor}, ${toColor} ${mix}%)` }}
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(share * 100, 4)}%` }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 120, damping: 20, delay: i * 0.12 }}
              >
                {share > 0.15 && `${Math.round(share * 100)}%`}
              </motion.div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
