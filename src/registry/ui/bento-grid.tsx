"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type BentoItem = {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  /** Decoration in the top of the tile. It scales up gently on hover. */
  visual?: ReactNode;
  /** Columns the tile spans on wide screens (out of 3). */
  colSpan?: 1 | 2 | 3;
  /** Rows the tile spans on wide screens. */
  rowSpan?: 1 | 2;
};

type BentoGridProps = {
  items: BentoItem[];
  className?: string;
};

// Full class names so Tailwind can find them.
const cols = { 1: "sm:col-span-1", 2: "sm:col-span-2", 3: "sm:col-span-3" };
const rows = { 1: "sm:row-span-1", 2: "sm:row-span-2" };

/** A grid of tiles in mixed sizes. Tiles fade up in turn and lift on hover. */
export function BentoGrid({ items, className = "" }: BentoGridProps) {
  return (
    <div className={`grid auto-rows-[11rem] grid-cols-1 gap-3 sm:grid-cols-3 ${className}`}>
      {items.map((item, i) => (
        <motion.div
          key={i}
          className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-lg dark:border-white/10 dark:bg-zinc-900 ${cols[item.colSpan ?? 1]} ${rows[item.rowSpan ?? 1]}`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 300, damping: 26, delay: i * 0.06 }}
        >
          {item.visual && (
            <div aria-hidden className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
              {item.visual}
            </div>
          )}
          <div className="relative">
            {item.icon && <div className="mb-2 text-orange-500">{item.icon}</div>}
            <h3 className="font-semibold text-zinc-900 dark:text-white">{item.title}</h3>
            {item.description && (
              <p className="mt-1 text-sm text-zinc-600 transition-colors group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200">
                {item.description}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
