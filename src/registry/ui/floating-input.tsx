"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, type ComponentProps } from "react";

type FloatingInputProps = Omit<ComponentProps<"input">, "placeholder"> & {
  label: string;
  /** Error message; shows below and gives the field a little shake. */
  error?: string;
};

export function FloatingInput({ label, error, id, className = "", ...props }: FloatingInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  return (
    <div className={`w-full ${className}`}>
      <motion.div
        // Re-keyed per message so each new error replays the shake.
        key={error ?? "ok"}
        className="relative"
        animate={error ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <input
          id={inputId}
          // A blank placeholder lets CSS know whether the field is empty.
          placeholder=" "
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="peer h-14 w-full rounded-xl border border-zinc-300 bg-white px-4 pb-2 pt-6 text-sm text-zinc-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15 aria-[invalid=true]:border-rose-500 aria-[invalid=true]:focus:ring-rose-500/15 dark:border-white/15 dark:bg-zinc-900 dark:text-white"
          {...props}
        />
        <label
          htmlFor={inputId}
          className="pointer-events-none absolute left-4 top-[18px] text-sm text-zinc-500 transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-orange-600 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-aria-[invalid=true]:text-rose-500 dark:text-zinc-400 dark:peer-focus:text-orange-400"
        >
          {label}
        </label>
      </motion.div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            className="mt-1.5 overflow-hidden text-xs text-rose-600 dark:text-rose-400"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
