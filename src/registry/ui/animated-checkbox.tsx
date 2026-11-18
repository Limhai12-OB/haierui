"use client";

import { motion } from "motion/react";
import { useState, type ReactNode } from "react";

type AnimatedCheckboxProps = {
  label?: ReactNode;
  /** Controlled value. Leave undefined to let the checkbox manage itself. */
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Animate a line through the label when checked (great for to-do lists). */
  strike?: boolean;
  disabled?: boolean;
  className?: string;
};

export function AnimatedCheckbox({
  label,
  checked,
  defaultChecked = false,
  onChange,
  strike = false,
  disabled = false,
  className = "",
}: AnimatedCheckboxProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal;

  function toggle() {
    const next = !isOn;
    if (checked === undefined) setInternal(next);
    onChange?.(next);
  }

  return (
    <label
      className={`inline-flex select-none items-center gap-3 ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`}
    >
      <input type="checkbox" className="peer sr-only" checked={isOn} onChange={toggle} disabled={disabled} />
      <motion.span
        className="grid size-6 shrink-0 place-items-center rounded-md border-2 peer-focus-visible:ring-4 peer-focus-visible:ring-orange-400/30"
        initial={false}
        animate={{
          backgroundColor: isOn ? "#f97316" : "rgba(0,0,0,0)",
          borderColor: isOn ? "#f97316" : "#52525b",
        }}
        whileTap={{ scale: 0.85 }}
        transition={{ duration: 0.2 }}
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="white" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7"
            initial={false}
            animate={{ pathLength: isOn ? 1 : 0, opacity: isOn ? 1 : 0 }}
            transition={{ duration: 0.25, ease: "easeOut", delay: isOn ? 0.05 : 0 }}
          />
        </svg>
      </motion.span>
      {label && (
        <span
          className={`relative text-sm transition-colors duration-300 ${
            strike && isOn ? "text-zinc-500" : "text-zinc-800 dark:text-zinc-200"
          }`}
        >
          {label}
          {strike && (
            <motion.span
              aria-hidden
              className="absolute left-0 top-1/2 h-px w-full origin-left bg-zinc-500"
              initial={false}
              animate={{ scaleX: isOn ? 1 : 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          )}
        </span>
      )}
    </label>
  );
}
