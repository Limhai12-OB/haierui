"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type FlipWordsProps = {
  words: string[];
  /** Milliseconds each word stays on screen. */
  interval?: number;
  className?: string;
};

export function FlipWords({ words, interval = 2600, className = "" }: FlipWordsProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  const word = words[index] ?? "";

  return (
    <motion.span layout className={`relative inline-block [perspective:600px] ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${word}-${index}`}
          className="inline-block whitespace-nowrap"
          exit={{ opacity: 0, y: "-0.5em", rotateX: 70, filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease: "easeIn" }}
        >
          {word.split("").map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: "0.5em", rotateX: -80, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
              transition={{ delay: i * 0.035, type: "spring", stiffness: 300, damping: 22 }}
            >
              {letter === " " ? " " : letter}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
