"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  /** Image URL. Falls back to the person's initials. */
  avatar?: string;
};

type TestimonialCardProps = {
  testimonials: Testimonial[];
  /** Seconds each quote stays up. 0 turns autoplay off. */
  interval?: number;
  className?: string;
};

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** A quote card that cycles through testimonials, with a stack of avatars to jump between them. */
export function TestimonialCard({ testimonials, interval = 5, className = "" }: TestimonialCardProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const current = testimonials[index];

  useEffect(() => {
    if (!interval || paused || testimonials.length < 2) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % testimonials.length), interval * 1000);
    return () => clearTimeout(id);
  }, [index, interval, paused, testimonials.length]);

  return (
    <figure
      className={`relative w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <svg aria-hidden viewBox="0 0 32 32" className="absolute right-5 top-5 size-10 fill-orange-500/15">
        <path d="M9 7C5 9 3 13 3 18v7h9v-9H7c0-3 2-5 4-6L9 7zm16 0c-4 2-6 6-6 11v7h9v-9h-5c0-3 2-5 4-6l-2-3z" />
      </svg>
      <div className="relative min-h-28 pr-10" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={index}
            className="text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.3 }}
          >
            “{current.quote}”
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <figcaption className="mt-5 flex items-center justify-between gap-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">{current.name}</p>
            {current.role && <p className="text-xs text-zinc-500">{current.role}</p>}
          </motion.div>
        </AnimatePresence>
        <div className="flex -space-x-2">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.name}
              type="button"
              aria-label={`Show testimonial from ${t.name}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              animate={{ y: i === index ? -4 : 0, scale: i === index ? 1.08 : 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={`relative grid size-8 place-items-center overflow-hidden rounded-full border-2 border-white bg-zinc-200 text-[10px] font-semibold text-zinc-600 outline-none transition-[filter] focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-zinc-900 dark:bg-zinc-700 dark:text-zinc-200 ${
                i === index ? "z-10" : "grayscale hover:grayscale-0"
              }`}
            >
              {t.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.avatar} alt="" className="size-full object-cover" />
              ) : (
                initials(t.name)
              )}
            </motion.button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
