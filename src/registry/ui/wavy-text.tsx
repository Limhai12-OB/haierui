"use client";

import { motion } from "motion/react";
import { useState } from "react";

type WavyTextProps = {
  text: string;
  /** Loop forever, or ripple once each time it's hovered. */
  trigger?: "loop" | "hover";
  /** Wave height in em. */
  height?: number;
  className?: string;
};

export function WavyText({ text, trigger = "loop", height = 0.3, className = "" }: WavyTextProps) {
  const [wave, setWave] = useState(0);
  const letters = text.split("");
  const active = trigger === "loop" || wave > 0;

  return (
    <span
      className={`inline-block ${className}`}
      onPointerEnter={trigger === "hover" ? () => setWave((w) => w + 1) : undefined}
    >
      <span className="sr-only">{text}</span>
      {letters.map((letter, i) => (
        <motion.span
          // In hover mode, a new key replays the wave from the start.
          key={trigger === "hover" ? `${wave}-${i}` : i}
          aria-hidden
          className="inline-block"
          animate={active ? { y: ["0em", `-${height}em`, "0em"] } : undefined}
          transition={{
            duration: 0.6,
            delay: i * 0.05,
            ease: "easeInOut",
            ...(trigger === "loop" && { repeat: Infinity, repeatDelay: Math.max(1.2, letters.length * 0.05 - 0.3) }),
          }}
        >
          {letter === " " ? " " : letter}
        </motion.span>
      ))}
    </span>
  );
}
