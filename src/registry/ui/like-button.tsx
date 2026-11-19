"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type LikeButtonProps = {
  /** Controlled state. Leave undefined to let the button manage itself. */
  liked?: boolean;
  defaultLiked?: boolean;
  onChange?: (liked: boolean) => void;
  /** Like count, not including the viewer's own like. */
  count?: number;
  className?: string;
};

const PARTICLES = 8;
const COLORS = ["#f43f5e", "#fb923c", "#facc15", "#ec4899"];

export function LikeButton({ liked, defaultLiked = false, onChange, count, className = "" }: LikeButtonProps) {
  const [internal, setInternal] = useState(defaultLiked);
  const isLiked = liked ?? internal;
  const [burst, setBurst] = useState(0);

  function toggle() {
    const next = !isLiked;
    if (liked === undefined) setInternal(next);
    if (next) setBurst((b) => b + 1);
    onChange?.(next);
  }

  const total = count === undefined ? undefined : count + (isLiked ? 1 : 0);

  return (
    <button
      type="button"
      aria-pressed={isLiked}
      aria-label={isLiked ? "Unlike" : "Like"}
      onClick={toggle}
      className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-900/5 dark:text-zinc-300 dark:hover:bg-white/5 ${className}`}
    >
      <span className="relative grid size-6 place-items-center">
        {/* Remounts on every like so the burst replays. */}
        {burst > 0 && isLiked && <Burst key={burst} />}
        <motion.svg
          viewBox="0 0 24 24"
          className="relative size-6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={isLiked ? "#f43f5e" : "none"}
          stroke={isLiked ? "#f43f5e" : "currentColor"}
          animate={{ scale: isLiked ? [1, 1.35, 0.9, 1] : 1 }}
          transition={{ duration: 0.45 }}
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
        </motion.svg>
      </span>
      {total !== undefined && (
        <span className="relative inline-flex h-5 min-w-[2ch] overflow-hidden tabular-nums">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={total}
              initial={{ y: isLiked ? 14 : -14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: isLiked ? -14 : 14, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              {total.toLocaleString("en-US")}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
    </button>
  );
}

function Burst() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-rose-400"
        initial={{ scale: 0.3, opacity: 1 }}
        animate={{ scale: 2, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      {Array.from({ length: PARTICLES }, (_, i) => {
        const angle = (i / PARTICLES) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] size-1.5 rounded-full"
            style={{ background: COLORS[i % COLORS.length] }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(angle) * 20, y: Math.sin(angle) * 20, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        );
      })}
    </span>
  );
}
