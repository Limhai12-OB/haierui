"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

type TypewriterProps = {
  /** Words or phrases to type, one after another, on a loop. */
  words: string[];
  /** Milliseconds per typed character. */
  typingSpeed?: number;
  /** Milliseconds per deleted character. */
  deletingSpeed?: number;
  /** Milliseconds to hold a finished word before deleting it. */
  pause?: number;
  className?: string;
};

export function Typewriter({
  words,
  typingSpeed = 70,
  deletingSpeed = 40,
  pause = 1400,
  className = "",
}: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length] ?? "";
    const finished = !deleting && text === word;
    const delay = finished ? pause : deleting ? deletingSpeed : typingSpeed;

    const timer = setTimeout(() => {
      if (finished) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {text}
        <motion.span
          className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-current"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.55, repeat: Infinity, repeatType: "reverse" }}
        />
      </span>
    </span>
  );
}
