"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type TypingIndicatorProps = {
  /** Whether someone is typing. The bubble pops in and out when this changes. */
  typing?: boolean;
  /** Avatar shown next to the bubble. */
  avatar?: ReactNode;
  /** Read out to screen readers, e.g. "Ana is typing". */
  label?: string;
  className?: string;
};

/** A chat bubble with three bouncing dots that pops in while someone is typing. */
export function TypingIndicator({ typing = true, avatar, label = "Typing", className = "" }: TypingIndicatorProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div role="status" aria-live="polite" className={className}>
      <AnimatePresence>
        {typing && (
          <motion.div
            className="flex items-end gap-2"
            initial={{ opacity: 0, scale: 0.6, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 4 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            style={{ transformOrigin: "bottom left" }}
          >
            {avatar}
            <div className="flex h-9 items-center gap-1 rounded-2xl rounded-bl-md bg-zinc-100 px-4 dark:bg-zinc-800">
              <span className="sr-only">{label}</span>
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  className="size-2 rounded-full bg-zinc-400 dark:bg-zinc-500"
                  animate={reduceMotion ? { opacity: [0.4, 1, 0.4] } : { y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay: i * 0.16 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
