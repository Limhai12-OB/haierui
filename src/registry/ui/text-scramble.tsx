"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_/[]{}=+*^?#";

type TextScrambleProps = {
  text: string;
  /** Seconds until every character is revealed. */
  duration?: number;
  /** Scramble once on mount, or every time the pointer enters. */
  trigger?: "mount" | "hover";
  className?: string;
};

export function TextScramble({
  text,
  duration = 0.9,
  trigger = "mount",
  className = "",
}: TextScrambleProps) {
  const [display, setDisplay] = useState(text);
  const frame = useRef(0);

  const scramble = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const revealed = Math.floor(progress * text.length);
      setDisplay(
        text
          .split("")
          .map((char, i) =>
            i < revealed || char === " " ? char : CHARS[Math.floor(Math.random() * CHARS.length)],
          )
          .join(""),
      );
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
  }, [text, duration]);

  useEffect(() => {
    if (trigger === "mount") scramble();
    return () => cancelAnimationFrame(frame.current);
  }, [scramble, trigger]);

  return (
    <span
      className={`font-mono ${className}`}
      onPointerEnter={trigger === "hover" ? scramble : undefined}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>{display}</span>
    </span>
  );
}
