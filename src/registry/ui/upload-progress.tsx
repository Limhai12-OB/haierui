"use client";

import { AnimatePresence, motion } from "motion/react";

type UploadProgressProps = {
  fileName: string;
  /** Human-readable size, e.g. "4.2 MB". */
  fileSize?: string;
  /** 0–100. At 100 the card switches to its finished state. */
  progress: number;
  onCancel?: () => void;
  className?: string;
};

export function UploadProgress({ fileName, fileSize, progress, onCancel, className = "" }: UploadProgressProps) {
  const value = Math.min(Math.max(progress, 0), 100);
  const done = value >= 100;
  const extension = fileName.split(".").pop()?.slice(0, 4).toUpperCase() ?? "FILE";

  return (
    <motion.div
      layout
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-900 ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="relative grid size-10 shrink-0 place-items-center">
          <AnimatePresence mode="popLayout" initial={false}>
            {done ? (
              <motion.span
                key="done"
                className="grid size-10 place-items-center rounded-full bg-emerald-500 text-white"
                initial={{ scale: 0, rotate: -60 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 450, damping: 18 }}
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <motion.path d="M5 12.5l4.5 4.5L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.1 }} />
                </svg>
              </motion.span>
            ) : (
              <motion.span
                key="file"
                className="grid h-10 w-8 place-items-center rounded-md bg-orange-500/10 text-[9px] font-bold text-orange-600 dark:bg-orange-400/15 dark:text-orange-300"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
              >
                {extension}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate text-sm font-medium text-zinc-900 dark:text-white">{fileName}</span>
            <span className="shrink-0 text-xs tabular-nums text-zinc-500">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={done ? "done" : "progress"}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className={done ? "font-medium text-emerald-600 dark:text-emerald-400" : ""}
                >
                  {done ? "Uploaded" : `${Math.round(value)}%`}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          {fileSize && <div className="mt-0.5 text-xs text-zinc-500">{fileSize}</div>}

          <div className="relative mt-2.5 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <motion.div
              className={`absolute inset-y-0 left-0 rounded-full transition-colors duration-500 ${done ? "bg-emerald-500" : "bg-orange-500"}`}
              initial={false}
              animate={{ width: `${value}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 24 }}
            >
              {/* Moving sheen while uploading. */}
              {!done && (
                <motion.span
                  className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  animate={{ left: ["-30%", "110%"] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </motion.div>
          </div>
        </div>

        {onCancel && !done && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel upload"
            className="grid size-7 shrink-0 place-items-center rounded-lg text-zinc-500 transition hover:bg-zinc-900/[0.05] hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </motion.div>
  );
}
