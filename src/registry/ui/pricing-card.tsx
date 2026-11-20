"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";

type PricingCardProps = {
  plan: string;
  /** Price per month when billed monthly. */
  monthly: number;
  /** Price per month when billed yearly. */
  yearly: number;
  features: string[];
  currency?: string;
  cta?: string;
  onSelect?: (billing: "monthly" | "yearly") => void;
  className?: string;
};

const spring = { type: "spring", stiffness: 300, damping: 26 } as const;

export function PricingCard({
  plan,
  monthly,
  yearly,
  features,
  currency = "$",
  cta = "Get started",
  onSelect,
  className = "",
}: PricingCardProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const id = useId();
  const price = billing === "monthly" ? monthly : yearly;
  const saving = monthly > 0 ? Math.round((1 - yearly / monthly) * 100) : 0;

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900 ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-900 dark:text-white">{plan}</span>
        <div className="flex rounded-full bg-zinc-100 p-0.5 text-xs font-medium dark:bg-zinc-800" role="radiogroup" aria-label="Billing period">
          {(["monthly", "yearly"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={billing === option}
              onClick={() => setBilling(option)}
              className={`relative rounded-full px-2.5 py-1 capitalize transition-colors ${
                billing === option ? "text-zinc-900 dark:text-white" : "text-zinc-500"
              }`}
            >
              {billing === option && (
                <motion.span layoutId={`${id}-billing`} className="absolute inset-0 rounded-full bg-white shadow-sm dark:bg-zinc-700" transition={spring} />
              )}
              <span className="relative">{option}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-end gap-1.5">
        <span className="flex text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white" aria-label={`${currency}${price} per month`}>
          <span aria-hidden>{currency}</span>
          {String(price)
            .split("")
            .map((char, i, all) => (
              // Key from the right so the ones digit stays the ones digit.
              <Digit key={all.length - i} char={char} />
            ))}
        </span>
        <span className="mb-1.5 text-sm text-zinc-500">/ month</span>
        <motion.span
          className="mb-2 ml-auto rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"
          initial={false}
          animate={{ opacity: billing === "yearly" && saving > 0 ? 1 : 0, scale: billing === "yearly" ? 1 : 0.8 }}
          transition={spring}
        >
          Save {saving}%
        </motion.span>
      </div>

      <ul className="mt-4 space-y-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <svg className="size-4 shrink-0 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onSelect?.(billing)}
        className="mt-5 h-10 w-full rounded-xl bg-orange-500 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
      >
        {cta}
      </motion.button>
    </div>
  );
}

/** A single character; digits roll like an odometer when they change. */
function Digit({ char }: { char: string }) {
  if (!/\d/.test(char)) return <span aria-hidden>{char}</span>;
  return (
    <span aria-hidden className="relative inline-block h-[1.1em] overflow-hidden leading-[1.1em]">
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: `${-Number(char) * 1.1}em` }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} className="h-[1.1em] tabular-nums">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
