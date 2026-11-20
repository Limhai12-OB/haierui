"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ComponentProps } from "react";

type NotificationBellProps = Omit<ComponentProps<"button">, "children"> & {
  /** Unread count. The bell rings whenever it goes up. */
  count: number;
  /** Counts above this show as "max+". */
  max?: number;
};

export function NotificationBell({ count, max = 99, className = "", ...props }: NotificationBellProps) {
  const [previous, setPrevious] = useState(count);
  const [rings, setRings] = useState(0);
  // Ring only when the count goes up (adjusting state during render on prop change).
  if (count !== previous) {
    setPrevious(count);
    if (count > previous) setRings((r) => r + 1);
  }
  const label = count > max ? `${max}+` : String(count);

  return (
    <button
      type="button"
      aria-label={count ? `Notifications, ${count} unread` : "Notifications"}
      className={`relative grid size-11 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white ${className}`}
      {...props}
    >
      <motion.svg
        key={rings}
        className="size-5 origin-top"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={rings ? { rotate: [0, 22, -18, 14, -10, 6, -3, 0] } : undefined}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        {/* Clapper swings a little later than the bell. */}
        <motion.path
          d="M10.3 21a1.94 1.94 0 0 0 3.4 0"
          initial={false}
          animate={rings ? { x: [0, -2.5, 2.5, -2, 1.5, 0] } : undefined}
          transition={{ duration: 0.8, delay: 0.08 }}
        />
      </motion.svg>

      <AnimatePresence initial={false}>
        {count > 0 && (
          <motion.span
            className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center overflow-hidden rounded-full bg-orange-500 px-1 text-[11px] font-bold tabular-nums text-white ring-2 ring-white dark:ring-zinc-950"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 600, damping: 20 }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={label}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {label}
              </motion.span>
            </AnimatePresence>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
