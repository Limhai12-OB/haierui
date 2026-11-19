"use client";

import { motion } from "motion/react";

type StepperProps = {
  steps: string[];
  /** Index of the current step. Steps before it show as done. */
  current: number;
  className?: string;
};

export function Stepper({ steps, current, className = "" }: StepperProps) {
  return (
    <ol className={`flex w-full items-start ${className}`}>
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={step} className={`flex items-start ${i < steps.length - 1 ? "flex-1" : ""}`} aria-current={active ? "step" : undefined}>
            <div className="flex flex-col items-center gap-2">
              <motion.div
                className={`relative grid size-8 place-items-center rounded-full text-sm font-semibold transition-colors duration-300 ${
                  done
                    ? "bg-orange-500 text-white"
                    : active
                      ? "bg-white text-orange-600 ring-2 ring-orange-500 dark:bg-zinc-900 dark:text-orange-400"
                      : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
                animate={{ scale: active ? 1.1 : 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {active && (
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-full ring-2 ring-orange-500/50"
                    animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                {done ? (
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <motion.path d="M5 12.5l4.5 4.5L19 7" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.3 }} />
                  </svg>
                ) : (
                  i + 1
                )}
              </motion.div>
              <span
                className={`whitespace-nowrap text-xs font-medium transition-colors ${
                  done || active ? "text-zinc-900 dark:text-white" : "text-zinc-500"
                }`}
              >
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="relative mx-2 mt-[15px] h-0.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <motion.div
                  className="absolute inset-0 origin-left bg-orange-500"
                  initial={false}
                  animate={{ scaleX: done ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
