"use client";

import { motion } from "motion/react";
import { useState } from "react";

type Day = {
  /** ISO date, e.g. "2026-03-14". */
  date: string;
  count: number;
};

type ContributionGraphProps = {
  /** One entry per day, oldest first. The first entry starts a new column. */
  data: Day[];
  /** Pixel size of each square. */
  cellSize?: number;
  /** Word used in the hover readout. */
  unit?: string;
  className?: string;
};

// Level 0 (empty) to 4 (busiest).
const levelClass = [
  "bg-zinc-200/80 dark:bg-zinc-800",
  "bg-orange-200 dark:bg-orange-950",
  "bg-orange-300 dark:bg-orange-800",
  "bg-orange-400 dark:bg-orange-600",
  "bg-orange-500 dark:bg-orange-400",
];

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function ContributionGraph({ data, cellSize = 12, unit = "contribution", className = "" }: ContributionGraphProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.count));
  const total = data.reduce((sum, d) => sum + d.count, 0);
  const columns = Math.ceil(data.length / 7);
  const level = (count: number) => (count === 0 ? 0 : Math.min(4, Math.ceil((count / max) * 4)));
  const plural = (n: number) => `${n.toLocaleString("en-US")} ${unit}${n === 1 ? "" : "s"}`;
  const day = hovered !== null ? data[hovered] : null;

  return (
    <div className={`inline-flex flex-col gap-3 ${className}`}>
      <div className="h-4 text-xs text-zinc-500">
        {day ? (
          <>
            <span className="font-medium text-zinc-900 dark:text-white">{plural(day.count)}</span> on {dateFormat.format(new Date(day.date))}
          </>
        ) : (
          <>
            <span className="font-medium text-zinc-900 dark:text-white">{plural(total)}</span> in the last {columns} weeks
          </>
        )}
      </div>

      <div
        className="grid grid-flow-col gap-[3px]"
        style={{ gridTemplateRows: `repeat(7, ${cellSize}px)`, gridAutoColumns: `${cellSize}px` }}
        onPointerLeave={() => setHovered(null)}
      >
        {data.map((d, i) => {
          const column = Math.floor(i / 7);
          return (
            <motion.div
              key={d.date}
              className={`rounded-[3px] ${levelClass[level(d.count)]} ${hovered === i ? "ring-2 ring-zinc-900/60 dark:ring-white/70" : ""}`}
              initial={{ opacity: 0, scale: 0.3 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 22, delay: column * 0.025 + (i % 7) * 0.01 }}
              onPointerEnter={() => setHovered(i)}
              aria-label={`${plural(d.count)} on ${d.date}`}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-end gap-1 text-[10px] text-zinc-500">
        Less
        {levelClass.map((c) => (
          <span key={c} className={`rounded-[2px] ${c}`} style={{ width: cellSize - 2, height: cellSize - 2 }} />
        ))}
        More
      </div>
    </div>
  );
}
