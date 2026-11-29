"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";

type Swatch = { name: string; value: string };

type ColorSwatchesProps = {
  colors: Swatch[];
  /** Value of the color selected at first. Defaults to the first color. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Diameter of each swatch in pixels. */
  size?: number;
  /** Accessible name for the group. */
  label?: string;
  className?: string;
};

/** A row of color swatches. A ring springs to the picked color and a check pops in. */
export function ColorSwatches({ colors, defaultValue, onChange, size = 32, label = "Color", className = "" }: ColorSwatchesProps) {
  const [selected, setSelected] = useState(defaultValue ?? colors[0]?.value);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const ringId = useId();

  function select(value: string) {
    setSelected(value);
    onChange?.(value);
  }

  function onKeyDown(e: KeyboardEvent, index: number) {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + colors.length) % colors.length;
    buttons.current[next]?.focus();
    select(colors[next].value);
  }

  return (
    <div role="radiogroup" aria-label={label} className={`flex flex-wrap items-center gap-3 ${className}`}>
      {colors.map((color, i) => {
        const checked = color.value === selected;
        return (
          <motion.button
            key={color.value}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={color.name}
            title={color.name}
            tabIndex={checked ? 0 : -1}
            onClick={() => select(color.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative grid place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-zinc-950"
            style={{ width: size, height: size }}
          >
            {checked && (
              <motion.span
                layoutId={ringId}
                aria-hidden
                className="absolute -inset-[5px] rounded-full border-2"
                style={{ borderColor: color.value }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
              />
            )}
            <span className="absolute inset-0 rounded-full shadow-inner ring-1 ring-black/10 dark:ring-white/15" style={{ background: color.value }} />
            <AnimatePresence>
              {checked && (
                <motion.svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="relative size-1/2 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 600, damping: 25 }}
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </motion.svg>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
}
