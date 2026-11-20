"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";

type Variant = "info" | "success" | "warning" | "error";

type AlertProps = {
  variant?: Variant;
  title: ReactNode;
  children?: ReactNode;
  /** Show a close button. The alert collapses smoothly when closed. */
  dismissible?: boolean;
  onDismiss?: () => void;
  /** Space below the alert in pixels. It collapses together with the alert. */
  gap?: number;
  className?: string;
};

const styles: Record<Variant, { box: string; icon: string; path: string }> = {
  info: {
    box: "border-sky-500/25 bg-sky-500/[0.07] text-sky-950 dark:text-sky-100",
    icon: "bg-sky-500",
    path: "M12 11v6M12 7.5v.5",
  },
  success: {
    box: "border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-950 dark:text-emerald-100",
    icon: "bg-emerald-500",
    path: "M6.5 12.5l3.5 3.5 7.5-8",
  },
  warning: {
    box: "border-amber-500/30 bg-amber-500/[0.08] text-amber-950 dark:text-amber-100",
    icon: "bg-amber-500",
    path: "M12 7v6M12 16.5v.5",
  },
  error: {
    box: "border-rose-500/25 bg-rose-500/[0.07] text-rose-950 dark:text-rose-100",
    icon: "bg-rose-500",
    path: "M8 8l8 8M16 8l-8 8",
  },
};

export function Alert({ variant = "info", title, children, dismissible = false, onDismiss, gap = 12, className = "" }: AlertProps) {
  const [open, setOpen] = useState(true);
  const style = styles[variant];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role={variant === "error" || variant === "warning" ? "alert" : "status"}
          className="overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 36 }}
        >
          <div style={{ paddingBottom: gap }}>
            <motion.div
              className={`relative flex gap-3 rounded-xl border p-3.5 pr-10 ${style.box} ${className}`}
              initial={{ y: -8, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ x: 24 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              <motion.span
                className={`mt-px grid size-5 shrink-0 place-items-center rounded-full text-white ${style.icon}`}
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 18, delay: 0.1 }}
              >
                <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <motion.path d={style.path} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3, delay: 0.2 }} />
                </svg>
              </motion.span>
              <div className="min-w-0 text-sm">
                <div className="font-semibold">{title}</div>
                {children && <div className="mt-0.5 opacity-75">{children}</div>}
              </div>
              {dismissible && (
                <button
                  type="button"
                  aria-label="Dismiss"
                  onClick={() => {
                    setOpen(false);
                    onDismiss?.();
                  }}
                  className="absolute right-2 top-2 grid size-7 place-items-center rounded-lg opacity-60 transition hover:bg-current/10 hover:opacity-100"
                >
                  <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
