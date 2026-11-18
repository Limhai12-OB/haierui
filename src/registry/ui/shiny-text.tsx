"use client";

import { motion } from "motion/react";

type ShinyTextProps = {
  text: string;
  /** Resting text color. Defaults to zinc-400 / zinc-500 (light / dark). */
  baseColor?: string;
  /** Color of the light sweep. Defaults to near-black / white (light / dark). */
  shineColor?: string;
  /** Seconds per sweep. */
  duration?: number;
  className?: string;
};

export function ShinyText({
  text,
  baseColor,
  shineColor,
  duration = 2.5,
  className = "",
}: ShinyTextProps) {
  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent [--shiny-base:#a1a1aa] [--shiny-shine:#18181b] dark:[--shiny-base:#71717a] dark:[--shiny-shine:#ffffff] ${className}`}
      style={{
        backgroundImage: `linear-gradient(110deg, var(--shiny-base) 35%, var(--shiny-shine) 50%, var(--shiny-base) 65%)`,
        ...(baseColor && { "--shiny-base": baseColor }),
        ...(shineColor && { "--shiny-shine": shineColor }),
        backgroundSize: "250% 100%",
        WebkitBackgroundClip: "text",
      }}
      initial={{ backgroundPosition: "150% 0%" }}
      animate={{ backgroundPosition: "-50% 0%" }}
      transition={{ duration, repeat: Infinity, repeatDelay: 0.6, ease: "linear" }}
    >
      {text}
    </motion.span>
  );
}
