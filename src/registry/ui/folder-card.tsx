"use client";

import { motion, type Variants } from "motion/react";

type FolderCardProps = {
  title: string;
  /** Small line under the title, e.g. "12 files". */
  subtitle?: string;
  /** Names on the papers that slide out (up to 3 are shown). */
  files?: string[];
  className?: string;
};

const spring = { type: "spring", stiffness: 320, damping: 24 } as const;

const front: Variants = {
  closed: { rotateX: 0, y: 0 },
  open: { rotateX: -32, y: 6, transition: spring },
};

const paper: Variants = {
  closed: { y: 0, x: 0, rotate: 0, transition: spring },
  open: (i: number) => ({
    y: -54 - (i === 1 ? 14 : 0),
    x: (i - 1) * 46,
    rotate: (i - 1) * 9,
    transition: { ...spring, delay: 0.04 * i },
  }),
};

export function FolderCard({ title, subtitle, files = ["Brief.pdf", "Moodboard.png", "Notes.md"], className = "" }: FolderCardProps) {
  return (
    <motion.div
      tabIndex={0}
      initial="closed"
      animate="closed"
      whileHover="open"
      whileFocus="open"
      className={`group relative h-44 w-60 cursor-pointer rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950 ${className}`}
      style={{ perspective: 800 }}
    >
      {/* Back of the folder with its tab. */}
      <div className="absolute inset-x-0 bottom-0 h-36 rounded-2xl rounded-tl-none bg-orange-500 dark:bg-orange-600">
        <div className="absolute -top-4 left-0 h-5 w-24 rounded-t-xl bg-orange-500 dark:bg-orange-600" />
      </div>

      {/* Papers. */}
      {files.slice(0, 3).map((name, i) => (
        <motion.div
          key={name}
          custom={i}
          variants={paper}
          className="absolute bottom-6 left-[14%] flex h-28 w-[72%] flex-col gap-1.5 rounded-lg border border-zinc-200 bg-white p-3 shadow-md dark:border-zinc-300 dark:bg-zinc-100"
          style={{ zIndex: i === 1 ? 3 : 2 }}
        >
          <span className="truncate text-[11px] font-semibold text-zinc-800">{name}</span>
          <span className="h-1.5 w-full rounded-full bg-zinc-200" />
          <span className="h-1.5 w-4/5 rounded-full bg-zinc-200" />
          <span className="h-1.5 w-3/5 rounded-full bg-zinc-200" />
        </motion.div>
      ))}

      {/* Front flap, tilts open toward you. */}
      <motion.div
        variants={front}
        className="absolute inset-x-0 bottom-0 z-10 flex h-32 origin-bottom flex-col justify-end rounded-2xl bg-gradient-to-b from-orange-300 to-orange-400 p-4 shadow-[0_-1px_0_rgba(255,255,255,0.5)_inset] dark:from-orange-400 dark:to-orange-500"
      >
        <span className="font-semibold text-orange-950">{title}</span>
        {subtitle && <span className="text-xs text-orange-900/70">{subtitle}</span>}
      </motion.div>
    </motion.div>
  );
}
