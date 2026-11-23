"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type ProductColor = {
  name: string;
  /** Any CSS color. Used for the swatch and the backdrop. */
  value: string;
  /** Optional product photo for this color. */
  image?: string;
};

type ProductCardProps = {
  name: string;
  price: string;
  colors: ProductColor[];
  tag?: string;
  onAddToCart?: (color: ProductColor) => void;
  className?: string;
};

export function ProductCard({ name, price, colors, tag, onAddToCart, className = "" }: ProductCardProps) {
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState(false);
  const color = colors[active];

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(timer);
  }, [added]);

  if (!color) return null;

  return (
    <div
      className={`w-72 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-900 ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={color.name}
            className="absolute inset-0 grid place-items-center"
            style={{ background: `radial-gradient(circle at 50% 40%, color-mix(in oklab, ${color.value} 35%, white), ${color.value})` }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {color.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={color.image} alt={`${name} in ${color.name}`} className="size-full object-cover" />
            ) : (
              <motion.svg
                className="size-24 text-white/90 drop-shadow-lg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ y: 12, rotate: -8 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <path d="M6 7h12l-1 13H7z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </motion.svg>
            )}
          </motion.div>
        </AnimatePresence>
        {tag && (
          <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-xs font-semibold text-zinc-900 backdrop-blur">
            {tag}
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-zinc-900 dark:text-white">{name}</h3>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={color.name}
                className="text-sm text-zinc-500 dark:text-zinc-400"
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
              >
                {color.name}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="font-semibold text-zinc-900 dark:text-white">{price}</p>
        </div>

        <div role="radiogroup" aria-label="Color" className="mt-4 flex gap-2">
          {colors.map((c, i) => (
            <button
              key={c.name}
              type="button"
              role="radio"
              aria-checked={i === active}
              aria-label={c.name}
              onClick={() => setActive(i)}
              className="relative grid size-8 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {i === active && (
                <motion.span
                  layoutId={`product-card-ring-${name}`}
                  className="absolute inset-0 rounded-full border-2 border-zinc-900 dark:border-white"
                  transition={{ type: "spring", stiffness: 500, damping: 32 }}
                />
              )}
              <span className="size-5 rounded-full border border-black/10" style={{ background: c.value }} />
            </button>
          ))}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setAdded(true);
            onAddToCart?.(color);
          }}
          className={`mt-5 flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-xl text-sm font-medium transition-colors ${
            added ? "bg-emerald-500 text-white" : "bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={added ? "added" : "add"}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
            >
              {added ? "Added to cart" : "Add to cart"}
            </motion.span>
          </AnimatePresence>
        </motion.button>
        <span aria-live="polite" className="sr-only">
          {added ? `${name} in ${color.name} added to cart` : ""}
        </span>
      </div>
    </div>
  );
}
