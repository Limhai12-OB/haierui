"use client";

import { animate, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { useRef, useState, type ReactNode } from "react";

type SwipeCard = { id: string | number; content: ReactNode };
type Direction = "left" | "right";

type SwipeCardsProps = {
  cards: SwipeCard[];
  /** Called after a card is swiped away. The card then goes to the back of the deck. */
  onSwipe?: (id: SwipeCard["id"], direction: Direction) => void;
  className?: string;
};

export function SwipeCards({ cards, onSwipe, className = "" }: SwipeCardsProps) {
  // Each card gets a fresh key every time it goes back into the deck,
  // so it remounts at rest instead of sliding back from off-screen.
  const nextKey = useRef(cards.length);
  const [deck, setDeck] = useState(() => cards.map((card, i) => ({ card, key: i })));

  function handleSwipe(direction: Direction) {
    const [top] = deck;
    if (!top) return;
    setDeck((prev) => [...prev.slice(1), { card: prev[0].card, key: nextKey.current++ }]);
    onSwipe?.(top.card.id, direction);
  }

  return (
    <div className={`relative h-80 w-64 ${className}`}>
      {deck
        .slice(0, 3)
        .map((item, index) => (
          <DeckCard key={item.key} index={index} onSwipe={handleSwipe}>
            {item.card.content}
          </DeckCard>
        ))
        .reverse()}
    </div>
  );
}

function DeckCard({
  children,
  index,
  onSwipe,
}: {
  children: ReactNode;
  index: number;
  onSwipe: (direction: Direction) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-18, 18]);
  const isTop = index === 0;

  async function handleDragEnd(_: unknown, info: PanInfo) {
    // Count a quick flick as a swipe even if it didn't travel far.
    const power = info.offset.x + info.velocity.x * 0.2;
    if (Math.abs(power) < 120) {
      animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
      return;
    }
    const direction: Direction = power > 0 ? "right" : "left";
    await animate(x, direction === "right" ? 600 : -600, { duration: 0.3, ease: "easeOut" });
    onSwipe(direction);
  }

  return (
    <motion.div
      className="absolute inset-0 cursor-grab touch-pan-y select-none overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 shadow-2xl shadow-zinc-900/15 dark:shadow-black/50 active:cursor-grabbing"
      style={{ x, rotate, zIndex: 10 - index }}
      initial={{ scale: 0.85, y: 40, opacity: 0 }}
      animate={{ scale: 1 - index * 0.05, y: index * 14, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      drag={isTop ? "x" : false}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
    >
      {children}
    </motion.div>
  );
}
