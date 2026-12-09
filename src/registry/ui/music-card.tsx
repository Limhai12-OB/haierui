"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type MusicCardProps = {
  title: string;
  artist: string;
  /** Cover image URL. Falls back to a gradient. */
  cover?: string;
  /** Track length in seconds. */
  duration: number;
  /** Start playing right away. */
  defaultPlaying?: boolean;
  onPlayChange?: (playing: boolean) => void;
  className?: string;
};

const BARS = 5;

function formatTime(seconds: number) {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** A now-playing card with a bouncing equalizer, a seekable progress bar and play/pause controls. */
export function MusicCard({ title, artist, cover, duration, defaultPlaying = false, onPlayChange, className = "" }: MusicCardProps) {
  const [playing, setPlaying] = useState(defaultPlaying);
  const [time, setTime] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setTime((t) => (t + 0.25 >= duration ? 0 : t + 0.25));
    }, 250);
    return () => clearInterval(id);
  }, [playing, duration]);

  function toggle() {
    setPlaying((p) => {
      onPlayChange?.(!p);
      return !p;
    });
  }

  function skip(by: number) {
    setTime((t) => Math.min(duration, Math.max(0, t + by)));
  }

  return (
    <div className={`w-full max-w-xs rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-900 ${className}`}>
      <div className="flex items-center gap-3">
        <motion.div
          className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-orange-400 via-pink-500 to-violet-600"
          animate={{ scale: playing ? 1 : 0.92 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {cover && <img src={cover} alt="" className="size-full object-cover" />}
        </motion.div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-zinc-900 dark:text-white">{title}</p>
          <p className="truncate text-xs text-zinc-500">{artist}</p>
        </div>
        <div aria-hidden className="flex h-5 items-end gap-0.5">
          {Array.from({ length: BARS }, (_, i) => (
            <motion.span
              key={i}
              className="w-1 rounded-full bg-orange-500"
              animate={
                playing && !reduceMotion
                  ? { height: ["20%", "100%", "45%", "80%", "20%"] }
                  : { height: "20%" }
              }
              transition={
                playing && !reduceMotion
                  ? { duration: 0.9 + i * 0.13, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }
                  : { duration: 0.3 }
              }
            />
          ))}
        </div>
      </div>

      <div className="mt-4">
        <input
          type="range"
          min={0}
          max={duration}
          step={0.25}
          value={time}
          onChange={(e) => setTime(Number(e.target.value))}
          aria-label="Seek"
          aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
          className="h-1 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-orange-500 dark:bg-white/10 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange-500"
          style={{ backgroundImage: `linear-gradient(to right, #f97316 ${(time / duration) * 100}%, transparent 0)` }}
        />
        <div className="mt-1 flex justify-between text-[11px] tabular-nums text-zinc-500">
          <span>{formatTime(time)}</span>
          <span>-{formatTime(duration - time)}</span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-6 text-zinc-700 dark:text-zinc-300">
        <button type="button" aria-label="Back 10 seconds" onClick={() => skip(-10)} className="rounded-full p-1.5 outline-none transition-colors hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-500 dark:hover:text-white">
          <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
            <path d="M11 6v12L2.5 12 11 6zm1 6 8.5 6V6L12 12z" />
          </svg>
        </button>
        <motion.button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={toggle}
          whileTap={{ scale: 0.9 }}
          className="grid size-11 place-items-center rounded-full bg-zinc-900 text-white outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-900 dark:focus-visible:ring-offset-zinc-900"
        >
          <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
            {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13l11-6.5z" />}
          </svg>
        </motion.button>
        <button type="button" aria-label="Forward 10 seconds" onClick={() => skip(10)} className="rounded-full p-1.5 outline-none transition-colors hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-500 dark:hover:text-white">
          <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
            <path d="M13 6v12l8.5-6L13 6zm-1 6L3.5 6v12l8.5-6z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
