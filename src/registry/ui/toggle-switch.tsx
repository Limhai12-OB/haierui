"use client";

import { motion } from "motion/react";
import { useState } from "react";

type ToggleSwitchProps = {
  /** Controlled value. Leave undefined to let the switch manage itself. */
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Accessible name, read by screen readers. */
  label?: string;
  disabled?: boolean;
  className?: string;
};

export function ToggleSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  disabled = false,
  className = "",
}: ToggleSwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal;

  function toggle() {
    const next = !isOn;
    if (checked === undefined) setInternal(next);
    onChange?.(next);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      disabled={disabled}
      onClick={toggle}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${
        isOn ? "justify-end bg-orange-500" : "justify-start bg-zinc-300 dark:bg-zinc-700"
      } ${className}`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className="size-6 rounded-full bg-white shadow-md"
      />
    </button>
  );
}
