"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Skeleton } from "@/registry/ui/skeleton";

export default function SkeletonDemo() {
  const [loading, setLoading] = useState(true);
  const [reloads, setReloads] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, [reloads]);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div aria-busy={loading} className="relative h-36 w-full rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-zinc-900">
        <AnimatePresence mode="wait" initial={false}>
          {loading ? (
            <motion.div key="skeleton" exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="flex gap-4">
              <Skeleton className="size-12 shrink-0 rounded-full" />
              <div className="flex-1 space-y-3 pt-1">
                <Skeleton className="h-4 w-2/5 rounded-md" />
                <Skeleton className="h-3 w-full rounded-md" />
                <Skeleton className="h-3 w-4/5 rounded-md" />
                <Skeleton className="h-3 w-3/5 rounded-md" />
              </div>
            </motion.div>
          ) : (
            <motion.div key="content" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-pink-500 font-semibold text-white">
                DK
              </span>
              <div className="text-sm">
                <p className="font-semibold text-zinc-900 dark:text-white">Dara Kim</p>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                  Just shipped the new onboarding flow. Signups are up 18% in the first week.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button
        type="button"
        disabled={loading}
        onClick={() => {
          setLoading(true);
          setReloads((n) => n + 1);
        }}
        className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 disabled:opacity-50 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/5"
      >
        Reload
      </button>
    </div>
  );
}
