"use client";

import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useRef, useState, type ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  /** Seconds for the content to scroll one full length. */
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
};

export function Marquee({
  children,
  duration = 20,
  reverse = false,
  pauseOnHover = true,
  className = "",
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [paused, setPaused] = useState(false);

  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    if (paused || !track) return;
    // The track holds two copies, so half its width is one full loop.
    const loopWidth = track.scrollWidth / 2;
    if (!loopWidth) return;
    const step = (loopWidth / duration) * (delta / 1000);
    let next = x.get() + (reverse ? step : -step);
    if (next <= -loopWidth) next += loopWidth;
    if (next > 0) next -= loopWidth;
    x.set(next);
  });

  return (
    <div
      className={`overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] ${className}`}
      onPointerEnter={() => pauseOnHover && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <motion.div ref={trackRef} style={{ x }} className="flex w-max">
        <div className="flex shrink-0 items-center gap-4 pr-4">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center gap-4 pr-4">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
