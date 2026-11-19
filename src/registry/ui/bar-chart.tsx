"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Datum = { label: string; value: number };

type BarChartProps = {
  data: Datum[];
  /** Chart height in pixels (bars area). */
  height?: number;
  formatValue?: (value: number) => string;
  className?: string;
};

export function BarChart({
  data,
  height = 200,
  formatValue = (v) => v.toLocaleString("en-US"),
  className = "",
}: BarChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-end gap-2 border-b border-zinc-200 dark:border-white/10 sm:gap-3" style={{ height }} onPointerLeave={() => setHovered(null)}>
        {data.map((d, i) => {
          const dim = hovered !== null && hovered !== i;
          return (
            <div key={d.label} className="relative flex h-full flex-1 items-end" onPointerEnter={() => setHovered(i)}>
              <motion.div
                className="relative w-full origin-bottom rounded-t-md bg-gradient-to-t from-orange-500 to-rose-400"
                style={{ height: `${(d.value / max) * 100}%` }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                animate={{ opacity: dim ? 0.35 : 1 }}
                transition={{ scaleY: { type: "spring", stiffness: 120, damping: 16, delay: i * 0.06 }, opacity: { duration: 0.2 } }}
              >
                <AnimatePresence>
                  {hovered === i && (
                    <motion.span
                      className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-900 px-2 py-1 text-xs font-medium text-white dark:bg-white dark:text-zinc-900"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.15 }}
                    >
                      {formatValue(d.value)}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-3">
        {data.map((d, i) => (
          <span
            key={d.label}
            className={`flex-1 text-center text-xs transition-colors ${hovered === i ? "text-zinc-900 dark:text-white" : "text-zinc-500"}`}
          >
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
