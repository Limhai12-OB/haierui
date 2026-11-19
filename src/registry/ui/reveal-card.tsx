"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealCardProps = {
  /** Any CSS background: a color, gradient or url(...). */
  cover: string;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Revealed on hover or keyboard focus. */
  children?: ReactNode;
  className?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function RevealCard({ cover, title, subtitle, children, className = "h-80 w-64" }: RevealCardProps) {
  return (
    <motion.div
      tabIndex={0}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      className={`relative overflow-hidden rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-orange-400/60 ${className}`}
    >
      <motion.div
        className="absolute inset-0"
        style={{ background: cover }}
        variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
        transition={{ duration: 0.6, ease }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        variants={{ rest: { opacity: 0.7 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.4 }}
      />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="text-lg font-semibold">{title}</h3>
        {subtitle && <p className="text-sm text-white/70">{subtitle}</p>}
        {children && (
          <motion.div
            className="overflow-hidden"
            variants={{
              rest: { height: 0, opacity: 0 },
              hover: { height: "auto", opacity: 1 },
            }}
            transition={{ duration: 0.45, ease }}
          >
            <div className="pt-3 text-sm leading-relaxed text-white/85">{children}</div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
