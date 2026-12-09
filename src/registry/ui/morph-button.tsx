"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type MorphButtonProps = {
  /** Label on the closed button. */
  label?: string;
  /** Placeholder for the input it morphs into. */
  placeholder?: string;
  /** Label on the submit button inside the open form. */
  submitLabel?: string;
  /** Message shown once the value is submitted. */
  successMessage?: string;
  /** Called with the entered value. Return a promise to show a pending state until it settles. */
  onSubmit?: (value: string) => void | Promise<void>;
  /** Input type, e.g. "email". */
  type?: "email" | "text";
  className?: string;
};

type Stage = "closed" | "open" | "sending" | "done";

const spring = { type: "spring", stiffness: 420, damping: 34 } as const;

/** A button that morphs into an inline input with its own submit button, then into a thank-you note. */
export function MorphButton({
  label = "Join the waitlist",
  placeholder = "you@example.com",
  submitLabel = "Submit",
  successMessage = "You're on the list!",
  onSubmit,
  type = "email",
  className = "",
}: MorphButtonProps) {
  const [stage, setStage] = useState<Stage>("closed");
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  useEffect(() => {
    if (stage === "open") inputRef.current?.focus();
  }, [stage]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    setStage("sending");
    try {
      await onSubmit?.(value.trim());
      setStage("done");
    } catch {
      setStage("open");
    }
  }

  return (
    <motion.div
      layout
      transition={spring}
      style={{ borderRadius: 999 }}
      className={`inline-flex overflow-hidden bg-zinc-900 text-sm font-medium text-white dark:bg-white dark:text-zinc-900 ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {stage === "closed" && (
          <motion.button
            key="closed"
            type="button"
            onClick={() => setStage("open")}
            className="px-5 py-2.5 outline-none focus-visible:underline"
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(4px)" }}
          >
            {label}
          </motion.button>
        )}
        {(stage === "open" || stage === "sending") && (
          <motion.form
            key="open"
            onSubmit={submit}
            onKeyDown={(e) => e.key === "Escape" && stage === "open" && setStage("closed")}
            className="flex items-center gap-1 p-1 pl-4"
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(4px)" }}
          >
            <label htmlFor={inputId} className="sr-only">
              {label}
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type={type}
              required
              value={value}
              disabled={stage === "sending"}
              onChange={(e) => setValue(e.target.value)}
              placeholder={placeholder}
              className="w-48 bg-transparent py-1.5 outline-none placeholder:text-white/50 dark:placeholder:text-zinc-900/40"
            />
            <button
              type="submit"
              disabled={stage === "sending"}
              className="rounded-full bg-white px-4 py-1.5 text-zinc-900 outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-orange-500 disabled:opacity-60 dark:bg-zinc-900 dark:text-white"
            >
              {stage === "sending" ? "…" : submitLabel}
            </button>
          </motion.form>
        )}
        {stage === "done" && (
          <motion.p
            key="done"
            role="status"
            className="flex items-center gap-2 px-5 py-2.5"
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
          >
            <svg viewBox="0 0 16 16" className="size-4 text-emerald-400 dark:text-emerald-600" aria-hidden>
              <motion.path
                d="M3 8.5l3 3 7-7"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              />
            </svg>
            {successMessage}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
