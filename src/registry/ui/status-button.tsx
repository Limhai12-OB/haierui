"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Status = "idle" | "loading" | "success" | "error";

type StatusButtonProps = {
  /** Runs on click. The button shows success when it resolves and error when it rejects. */
  onClick: () => Promise<unknown>;
  /** Label while idle. */
  children: ReactNode;
  loadingLabel?: ReactNode;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
  /** Milliseconds before returning to idle after success or error. */
  resetAfter?: number;
  disabled?: boolean;
  className?: string;
};

const colors: Record<Status, string> = {
  idle: "#18181b",
  loading: "#3f3f46",
  success: "#16a34a",
  error: "#dc2626",
};

function Spinner() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      animate={{ rotate: 360 }}
      transition={{ duration: 0.8, ease: "linear", repeat: Infinity }}
    >
      <path d="M12 3a9 9 0 1 0 9 9" />
    </motion.svg>
  );
}

function Mark({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <motion.path d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.1 }} />
    </svg>
  );
}

/** A button that morphs through loading, success and error while an async action runs. */
export function StatusButton({
  onClick,
  children,
  loadingLabel = "Saving…",
  successLabel = "Saved",
  errorLabel = "Try again",
  resetAfter = 2000,
  disabled = false,
  className = "",
}: StatusButtonProps) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  async function handleClick() {
    if (status === "loading") return;
    clearTimeout(timer.current);
    setStatus("loading");
    let next: Status = "success";
    try {
      await onClick();
    } catch {
      next = "error";
    }
    if (!mounted.current) return;
    setStatus(next);
    timer.current = setTimeout(() => setStatus("idle"), resetAfter);
  }

  const content: Record<Status, ReactNode> = {
    idle: children,
    loading: (
      <>
        <Spinner />
        {loadingLabel}
      </>
    ),
    success: (
      <>
        <Mark d="m5 12.5 4.5 4.5L19 7.5" />
        {successLabel}
      </>
    ),
    error: (
      <>
        <Mark d="M7 7l10 10M17 7 7 17" />
        {errorLabel}
      </>
    ),
  };

  return (
    <motion.button
      type="button"
      layout
      onClick={handleClick}
      disabled={disabled}
      aria-busy={status === "loading"}
      animate={{ backgroundColor: colors[status] }}
      transition={{ layout: { type: "spring", stiffness: 500, damping: 35 }, backgroundColor: { duration: 0.2 } }}
      style={{ borderRadius: 999 }}
      className={`relative inline-flex h-11 items-center justify-center overflow-hidden px-5 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 focus-visible:ring-offset-2 disabled:opacity-50 dark:focus-visible:ring-offset-zinc-950 ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          layout="position"
          className="inline-flex items-center gap-2 whitespace-nowrap"
          initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
          transition={{ duration: 0.2 }}
        >
          {content[status]}
        </motion.span>
      </AnimatePresence>
      <span aria-live="polite" className="sr-only">
        {status === "success" ? successLabel : status === "error" ? errorLabel : ""}
      </span>
    </motion.button>
  );
}
