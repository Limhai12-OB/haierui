"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type OtpInputProps = {
  /** Number of digits. */
  length?: number;
  /** Called once every digit is filled. */
  onComplete?: (code: string) => void;
  className?: string;
};

export function OtpInput({ length = 6, onComplete, className = "" }: OtpInputProps) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  function handleChange(raw: string) {
    const next = raw.replace(/\D/g, "").slice(0, length);
    setValue(next);
    if (next.length === length) onComplete?.(next);
  }

  // One real input sits invisibly on top, so typing, paste,
  // backspace and SMS autofill all work natively.
  return (
    <div className={`relative inline-flex gap-2 ${className}`}>
      <input
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        aria-label={`${length}-digit code`}
        className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
      />
      {Array.from({ length }, (_, i) => {
        const char = value[i];
        const isActive =
          focused && (i === value.length || (i === length - 1 && value.length === length));
        return (
          <div
            key={i}
            className={`relative grid size-12 place-items-center rounded-xl border bg-white dark:bg-zinc-900 text-xl font-semibold text-zinc-900 dark:text-white transition-all duration-200 ${
              isActive ? "border-orange-400 ring-4 ring-orange-400/20" : "border-zinc-300 dark:border-white/15"
            }`}
          >
            <AnimatePresence mode="popLayout">
              {char && (
                <motion.span
                  key={`${i}-${char}`}
                  initial={{ scale: 0.3, opacity: 0, y: 8 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.3, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 24 }}
                >
                  {char}
                </motion.span>
              )}
            </AnimatePresence>
            {isActive && !char && (
              <motion.span
                className="absolute h-6 w-0.5 rounded bg-zinc-900 dark:bg-white"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.55, repeat: Infinity, repeatType: "reverse" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
