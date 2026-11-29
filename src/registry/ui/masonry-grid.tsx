"use client";

import { motion } from "motion/react";
import { Children, type ReactNode } from "react";

type MasonryGridProps = {
  children: ReactNode;
  /** Narrowest a column may get, in pixels. Columns are added as space allows. */
  minColumnWidth?: number;
  /** Space between items, in pixels. */
  gap?: number;
  className?: string;
};

/** A Pinterest-style layout for items of uneven height. Items fade up as they scroll in. */
export function MasonryGrid({ children, minColumnWidth = 180, gap = 12, className = "" }: MasonryGridProps) {
  return (
    <div className={className} style={{ columnWidth: minColumnWidth, columnGap: gap }}>
      {Children.toArray(children).map((child, i) => (
        <motion.div
          key={i}
          className="break-inside-avoid"
          style={{ marginBottom: gap }}
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
