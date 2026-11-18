"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

type AnimatedListProps = {
  /** Items to reveal one by one, newest on top. Loops forever. */
  items: ReactNode[];
  /** Milliseconds between new items. */
  interval?: number;
  /** Most items shown at once. */
  maxVisible?: number;
  className?: string;
};

export function AnimatedList({
  items,
  interval = 2000,
  maxVisible = 4,
  className = "",
}: AnimatedListProps) {
  // Total items revealed so far; keeps counting so the list loops.
  const [count, setCount] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => setCount((c) => c + 1), interval);
    return () => clearInterval(timer);
  }, [interval]);

  if (!items.length) return null;

  const visible = Array.from({ length: Math.min(count, maxVisible) }, (_, k) => {
    const n = count - 1 - k;
    return { key: n, node: items[n % items.length] };
  });

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        {visible.map(({ key, node }) => (
          <motion.div
            key={key}
            layout
            initial={{ opacity: 0, scale: 0.85, y: -24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
          >
            {node}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
