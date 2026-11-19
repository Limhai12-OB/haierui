"use client";

import { motion } from "motion/react";
import { useState } from "react";

type StarRatingProps = {
  /** Controlled value. Leave undefined to let it manage itself. */
  value?: number;
  defaultValue?: number;
  max?: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  label?: string;
  className?: string;
};

export function StarRating({
  value,
  defaultValue = 0,
  max = 5,
  onChange,
  readOnly = false,
  label = "Rating",
  className = "",
}: StarRatingProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const [pop, setPop] = useState(0);
  const current = value ?? internal;
  const shown = hover ?? current;

  function select(next: number) {
    if (readOnly) return;
    if (value === undefined) setInternal(next);
    setPop((p) => p + 1);
    onChange?.(next);
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`inline-flex items-center gap-1 ${className}`}
      onPointerLeave={() => setHover(null)}
    >
      {Array.from({ length: max }, (_, i) => {
        const n = i + 1;
        const filled = n <= shown;
        return (
          <motion.button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === current}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            disabled={readOnly}
            onPointerEnter={() => !readOnly && setHover(n)}
            onClick={() => select(n)}
            whileHover={readOnly ? undefined : { scale: 1.15 }}
            whileTap={readOnly ? undefined : { scale: 0.9 }}
            className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 disabled:cursor-default"
          >
            <motion.svg
              // New key on every selection replays the pop on the chosen stars.
              key={n <= current ? `on-${pop}` : "off"}
              viewBox="0 0 24 24"
              className={`size-8 transition-colors ${filled ? "fill-amber-400 text-amber-400" : "fill-transparent text-zinc-300 dark:text-zinc-700"}`}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              initial={n <= current && pop > 0 ? { scale: 0.4, rotate: -30 } : false}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 15, delay: (n - 1) * 0.05 }}
            >
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L2.9 9.4l6.3-.9z" />
            </motion.svg>
          </motion.button>
        );
      })}
    </div>
  );
}
