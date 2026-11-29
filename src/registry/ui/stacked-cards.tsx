"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type KeyboardEvent, type ReactNode } from "react";

type StackedCardsProps = {
  /** Content of each card, front first. */
  cards: ReactNode[];
  /** Pixels between cards when the deck fans out on hover. */
  spread?: number;
  /** Called with the index (in `cards`) of the card now at the front. */
  onChange?: (index: number) => void;
  className?: string;
};

/** A deck of cards that fans out on hover. Click or press Enter to send the top card to the back. */
export function StackedCards({ cards, spread = 36, onChange, className = "" }: StackedCardsProps) {
  const reduceMotion = useReducedMotion();
  // order[0] is the index of the card on top.
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [fanned, setFanned] = useState(false);

  function next() {
    const nextOrder = [...order.slice(1), order[0]];
    setOrder(nextOrder);
    onChange?.(nextOrder[0]);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      next();
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Card ${order[0] + 1} of ${cards.length}. Press Enter for the next card.`}
      onClick={next}
      onKeyDown={onKeyDown}
      onPointerEnter={() => setFanned(true)}
      onPointerLeave={() => setFanned(false)}
      onFocus={() => setFanned(true)}
      onBlur={() => setFanned(false)}
      className={`relative h-44 w-64 cursor-pointer select-none rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-zinc-950 ${className}`}
    >
      {cards.map((card, index) => {
        const position = order.indexOf(index);
        const visible = position < 4;
        return (
          <motion.div
            key={index}
            aria-hidden={position !== 0}
            className="absolute inset-0 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-white/10 dark:bg-zinc-900"
            style={{ zIndex: cards.length - position, transformOrigin: "bottom center" }}
            initial={false}
            animate={
              fanned && !reduceMotion
                ? { x: position * spread, y: position * -4, rotate: position * 5, scale: 1 - position * 0.03, opacity: visible ? 1 : 0 }
                : { x: 0, y: position * -10, rotate: 0, scale: 1 - position * 0.06, opacity: visible ? 1 - position * 0.15 : 0 }
            }
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
          >
            {card}
          </motion.div>
        );
      })}
    </div>
  );
}
