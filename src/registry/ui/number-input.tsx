"use client";

import { AnimatePresence, motion, useAnimate } from "motion/react";
import { useEffect, useRef, useState } from "react";

type NumberInputProps = {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  onChange?: (value: number) => void;
  /** Formats the displayed number, e.g. as a price. */
  format?: (value: number) => string;
  className?: string;
};

const decimalsOf = (n: number) => (String(n).split(".")[1] ?? "").length;

/** A stepper whose digits roll. Hold a button to repeat, or use the arrow keys. */
export function NumberInput({
  value,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  label,
  onChange,
  format = String,
  className = "",
}: NumberInputProps) {
  const [inner, setInner] = useState(defaultValue);
  const [direction, setDirection] = useState(1);
  const current = value ?? inner;
  const currentRef = useRef(current);
  const repeatRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [scope, animate] = useAnimate();

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  useEffect(() => () => clearTimeout(repeatRef.current), []);

  /** Returns false when the value is already at a limit. */
  function change(delta: number) {
    const decimals = Math.max(decimalsOf(step), decimalsOf(currentRef.current));
    const next = Number(Math.min(max, Math.max(min, currentRef.current + delta)).toFixed(decimals));
    if (next === currentRef.current) {
      animate(scope.current, { x: [0, -5, 5, -3, 3, 0] }, { duration: 0.3 });
      return false;
    }
    currentRef.current = next;
    setDirection(Math.sign(delta));
    setInner(next);
    onChange?.(next);
    return true;
  }

  function startRepeat(delta: number) {
    if (!change(delta)) return;
    const tick = (delay: number) => {
      repeatRef.current = setTimeout(() => {
        if (change(delta)) tick(Math.max(40, delay * 0.85));
      }, delay);
    };
    tick(400);
  }

  const stopRepeat = () => clearTimeout(repeatRef.current);

  const button = (delta: number, name: string, path: string, disabled: boolean) => (
    <motion.button
      type="button"
      tabIndex={-1}
      aria-label={name}
      disabled={disabled}
      whileTap={{ scale: 0.85 }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        startRepeat(delta);
      }}
      onPointerUp={stopRepeat}
      onPointerLeave={stopRepeat}
      onPointerCancel={stopRepeat}
      className="grid size-9 place-items-center rounded-xl text-zinc-600 transition-colors hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent dark:text-zinc-300 dark:hover:bg-white/10"
    >
      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d={path} />
      </svg>
    </motion.button>
  );

  return (
    <div className={`inline-flex flex-col gap-1.5 ${className}`}>
      {label && <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</span>}
      <div
        ref={scope}
        className="inline-flex items-center gap-1 rounded-2xl border border-zinc-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-zinc-900"
      >
        {button(-step, "Decrease", "M5 12h14", current <= min)}
        <div
          role="spinbutton"
          tabIndex={0}
          aria-label={label}
          aria-valuenow={current}
          aria-valuetext={format(current)}
          aria-valuemin={Number.isFinite(min) ? min : undefined}
          aria-valuemax={Number.isFinite(max) ? max : undefined}
          onKeyDown={(e) => {
            const keys: Record<string, () => void> = {
              ArrowUp: () => change(step),
              ArrowRight: () => change(step),
              ArrowDown: () => change(-step),
              ArrowLeft: () => change(-step),
              PageUp: () => change(step * 10),
              PageDown: () => change(-step * 10),
              Home: () => Number.isFinite(min) && change(min - currentRef.current),
              End: () => Number.isFinite(max) && change(max - currentRef.current),
            };
            if (keys[e.key]) {
              e.preventDefault();
              keys[e.key]();
            }
          }}
          className="relative grid h-9 min-w-16 place-items-center overflow-hidden rounded-lg px-2 font-semibold tabular-nums text-zinc-900 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:text-white"
        >
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.span
              key={current}
              custom={direction}
              variants={{
                enter: (d: number) => ({ y: d > 0 ? 20 : -20, opacity: 0 }),
                center: { y: 0, opacity: 1 },
                exit: (d: number) => ({ y: d > 0 ? -20 : 20, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 600, damping: 35 }}
            >
              {format(current)}
            </motion.span>
          </AnimatePresence>
        </div>
        {button(step, "Increase", "M12 5v14M5 12h14", current >= max)}
      </div>
    </div>
  );
}
