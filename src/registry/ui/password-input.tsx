"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ComponentProps } from "react";

type PasswordInputProps = Omit<ComponentProps<"input">, "type"> & {
  label?: string;
  /** Show the strength meter and checklist. */
  showStrength?: boolean;
};

const rules = [
  { label: "8+ characters", test: (v: string) => v.length >= 8 },
  { label: "Upper & lowercase", test: (v: string) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
  { label: "A number", test: (v: string) => /\d/.test(v) },
  { label: "A symbol", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

const levels = [
  { label: "Too weak", color: "bg-rose-500", text: "text-rose-500" },
  { label: "Weak", color: "bg-rose-500", text: "text-rose-500" },
  { label: "Fair", color: "bg-amber-400", text: "text-amber-500" },
  { label: "Good", color: "bg-lime-500", text: "text-lime-600 dark:text-lime-400" },
  { label: "Strong", color: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
];

export function PasswordInput({ label = "Password", showStrength = true, className = "", onChange, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState(String(props.defaultValue ?? ""));
  const id = useId();
  const current = props.value !== undefined ? String(props.value) : value;
  const passed = rules.map((r) => r.test(current));
  const score = passed.filter(Boolean).length;
  const level = levels[score];

  return (
    <div className={`w-full ${className}`}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          {...props}
          onChange={(e) => {
            setValue(e.target.value);
            onChange?.(e);
          }}
          className="h-11 w-full rounded-xl border border-zinc-200 bg-white pl-3.5 pr-11 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-400/15 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-zinc-500 transition hover:bg-zinc-900/[0.05] hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <motion.circle cx="12" cy="12" r="3" animate={{ scale: visible ? 1 : 0.6, opacity: visible ? 1 : 0.5 }} />
            {/* The slash draws in while the password is hidden. */}
            <motion.path d="M4 4l16 16" initial={false} animate={{ pathLength: visible ? 0 : 1, opacity: visible ? 0 : 1 }} transition={{ duration: 0.25 }} />
          </svg>
        </button>
      </div>

      {showStrength && (
        <div className="mt-3">
          <div className="flex gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <motion.div
                  className={`h-full origin-left rounded-full ${level.color}`}
                  initial={false}
                  animate={{ scaleX: i < score ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30, delay: i * 0.04 }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex h-4 items-center text-xs font-medium">
            <AnimatePresence mode="wait" initial={false}>
              {current && (
                <motion.span
                  key={level.label}
                  className={level.text}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                >
                  {level.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {rules.map((rule, i) => (
              <li key={rule.label} className={`flex items-center gap-1.5 text-xs transition-colors ${passed[i] ? "text-zinc-900 dark:text-white" : "text-zinc-500"}`}>
                <span className={`grid size-3.5 place-items-center rounded-full transition-colors ${passed[i] ? "bg-emerald-500" : "bg-zinc-200 dark:bg-zinc-800"}`}>
                  <svg className="size-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <motion.path d="M5 12.5l4.5 4.5L19 7" initial={false} animate={{ pathLength: passed[i] ? 1 : 0, opacity: passed[i] ? 1 : 0 }} transition={{ duration: 0.25 }} />
                  </svg>
                </span>
                {rule.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
