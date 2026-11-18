"use client";

import { motion } from "motion/react";

type LoaderProps = {
  variant?: "dots" | "spinner" | "bars" | "pulse" | "orbit";
  /** Color comes from the text color, e.g. "text-orange-500". */
  className?: string;
  label?: string;
};

const loop = { repeat: Infinity, ease: "easeInOut" } as const;

export function Loader({ variant = "dots", className = "", label = "Loading" }: LoaderProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-flex items-center justify-center text-zinc-900 dark:text-white ${className}`}
    >
      {variant === "dots" && (
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="size-2 rounded-full bg-current"
              animate={{ y: [0, -7, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 0.8, delay: i * 0.15, ...loop }}
            />
          ))}
        </span>
      )}

      {variant === "spinner" && (
        <motion.span
          className="size-6 rounded-full border-[2.5px] border-current border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
        />
      )}

      {variant === "bars" && (
        <span className="flex h-6 items-center gap-1">
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="h-full w-1 rounded-full bg-current"
              animate={{ scaleY: [0.35, 1, 0.35] }}
              transition={{ duration: 0.9, delay: i * 0.12, ...loop }}
            />
          ))}
        </span>
      )}

      {variant === "pulse" && (
        <span className="relative grid size-6 place-items-center">
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              className="absolute size-full rounded-full bg-current"
              animate={{ scale: [0, 1], opacity: [0.7, 0] }}
              transition={{ duration: 1.4, delay: i * 0.7, repeat: Infinity, ease: "easeOut" }}
            />
          ))}
          <span className="size-2 rounded-full bg-current" />
        </span>
      )}

      {variant === "orbit" && (
        <motion.span
          className="relative size-6"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-current" />
          <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-current opacity-50" />
        </motion.span>
      )}
    </span>
  );
}
