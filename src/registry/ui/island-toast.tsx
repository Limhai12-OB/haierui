"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export type IslandMessage = {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
};

type IslandToastProps = {
  /** The message to show. null shows the small idle pill. */
  message: IslandMessage | null;
  /** Called when the message should close (after `duration`). */
  onDismiss: () => void;
  /** Milliseconds the message stays open. */
  duration?: number;
  className?: string;
};

export function IslandToast({ message, onDismiss, duration = 3000, className = "" }: IslandToastProps) {
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  });

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => onDismissRef.current(), duration);
    return () => clearTimeout(timer);
  }, [message, duration]);

  return (
    <motion.div
      layout
      role="status"
      aria-live="polite"
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      style={{ borderRadius: 28 }}
      className={`overflow-hidden bg-black text-white shadow-2xl shadow-black/50 ring-1 ring-white/10 ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {message ? (
          <motion.div
            key="open"
            initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
            transition={{ duration: 0.25 }}
            className="flex w-[320px] max-w-[calc(100vw-2rem)] items-center gap-3 p-2.5 pr-5"
          >
            {message.icon && (
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-lg">
                {message.icon}
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{message.title}</p>
              {message.description && (
                <p className="truncate text-xs text-zinc-400">{message.description}</p>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-8 w-28"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
