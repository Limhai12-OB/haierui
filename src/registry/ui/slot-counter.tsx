"use client";

import { motion } from "motion/react";

type SlotCounterProps = {
  value: number;
  /** Intl locale for separators, e.g. "en-US" → 12,345. */
  locale?: string;
  className?: string;
};

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function SlotCounter({ value, locale = "en-US", className = "" }: SlotCounterProps) {
  const formatted = new Intl.NumberFormat(locale).format(value);
  const chars = formatted.split("");

  return (
    <span className={`inline-flex tabular-nums leading-none ${className}`}>
      <span className="sr-only">{formatted}</span>
      {chars.map((char, i) => {
        // Key by place value (from the right) so digits keep their column
        // when the number grows or shrinks.
        const key = chars.length - i;
        return /\d/.test(char) ? (
          <Digit key={key} digit={Number(char)} />
        ) : (
          <span key={key} aria-hidden>
            {char}
          </span>
        );
      })}
    </span>
  );
}

function Digit({ digit }: { digit: number }) {
  return (
    <span aria-hidden className="relative inline-block h-[1em] overflow-hidden">
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: `${-digit * 10}%` }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="h-[1em]">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
