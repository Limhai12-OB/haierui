"use client";

import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

type ShuffleItem = { id: string | number; content: ReactNode };

type ShuffleGridProps = {
  items: ShuffleItem[];
  /** Milliseconds between shuffles. 0 turns auto-shuffle off. */
  interval?: number;
  /** Number of columns. */
  columns?: number;
  className?: string;
};

function shuffle<T>(list: T[]) {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function ShuffleGrid({ items, interval = 2500, columns = 4, className = "" }: ShuffleGridProps) {
  // Starts in the given order (same on server and client), then shuffles.
  const [order, setOrder] = useState(items);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!interval || paused) return;
    const timer = setInterval(() => setOrder((prev) => shuffle(prev)), interval);
    return () => clearInterval(timer);
  }, [interval, paused]);

  return (
    <div
      className={`grid gap-3 ${className}`}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {order.map((item) => (
        <motion.div key={item.id} layout transition={{ type: "spring", stiffness: 260, damping: 26 }}>
          {item.content}
        </motion.div>
      ))}
    </div>
  );
}
