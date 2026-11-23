"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type SplitFlapProps = {
  text: string;
  /** Number of tiles. Defaults to the text length; extra tiles stay blank. */
  length?: number;
  /** Characters each tile flips through, in order. */
  characters?: string;
  /** Milliseconds per flip. */
  flipDuration?: number;
  className?: string;
};

const DEFAULT_CHARACTERS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:-!?'&";

function nextCharacter(current: string, target: string, characters: string) {
  const from = characters.indexOf(current);
  // Characters outside the set can't be reached by flipping, so jump to them.
  if (from === -1 || !characters.includes(target)) return target;
  return characters[(from + 1) % characters.length];
}

function Tile({ target, characters, flipDuration }: { target: string; characters: string; flipDuration: number }) {
  const reduceMotion = useReducedMotion();
  const [{ current, previous, flips }, setState] = useState({ current: " ", previous: " ", flips: 0 });

  useEffect(() => {
    if (current === target) return;
    const timer = setTimeout(
      () =>
        setState((s) => ({
          previous: s.current,
          current: reduceMotion ? target : nextCharacter(s.current, target, characters),
          flips: s.flips + 1,
        })),
      flipDuration,
    );
    return () => clearTimeout(timer);
  }, [current, target, characters, flipDuration, reduceMotion]);

  const seconds = reduceMotion ? 0 : flipDuration / 2000;
  const half = "absolute inset-x-0 h-1/2 overflow-hidden bg-zinc-900 dark:bg-zinc-800";
  const glyph = "absolute inset-x-0 h-[200%] grid place-items-center";

  return (
    <span className="relative inline-block h-[1.5em] w-[1.05em] rounded-[0.18em] shadow-sm [perspective:300px]">
      {/* Top half: the new character, uncovered as the flap falls. */}
      <span className={`${half} top-0 rounded-t-[0.18em]`}>
        <span className={`${glyph} top-0`}>{current}</span>
      </span>
      {/* Bottom half: the old character until the flap lands on it. */}
      <span className={`${half} bottom-0 rounded-b-[0.18em]`}>
        <span className={`${glyph} bottom-0`}>{previous}</span>
      </span>
      {flips > 0 && (
        <>
          <motion.span
            key={`top-${flips}`}
            className={`${half} top-0 origin-bottom rounded-t-[0.18em] [backface-visibility:hidden]`}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: seconds, ease: "easeIn" }}
          >
            <span className={`${glyph} top-0`}>{previous}</span>
          </motion.span>
          <motion.span
            key={`bottom-${flips}`}
            className={`${half} bottom-0 origin-top rounded-b-[0.18em] [backface-visibility:hidden]`}
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: seconds, delay: seconds, ease: "easeOut" }}
          >
            <span className={`${glyph} bottom-0`}>{current}</span>
          </motion.span>
        </>
      )}
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-black/60" />
    </span>
  );
}

/** A departure-board display. Each tile flips through the alphabet to its letter. */
export function SplitFlap({
  text,
  length,
  characters = DEFAULT_CHARACTERS,
  flipDuration = 80,
  className = "",
}: SplitFlapProps) {
  const upper = text.toUpperCase();
  const tiles = Array.from(upper.padEnd(Math.max(length ?? 0, upper.length), " "));

  return (
    <span
      role="img"
      aria-label={text}
      className={`inline-flex gap-[0.12em] font-mono text-4xl font-bold text-orange-50 ${className}`}
    >
      {tiles.map((char, i) => (
        <Tile key={i} target={char} characters={characters} flipDuration={flipDuration} />
      ))}
    </span>
  );
}
