"use client";

import { motion } from "motion/react";
import type { MouseEvent, ReactNode } from "react";

type ConfettiButtonProps = {
  children: ReactNode;
  /** Confetti colors. */
  colors?: string[];
  /** Number of pieces per burst. */
  count?: number;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
};

const DEFAULT_COLORS = ["#fb923c", "#f43f5e", "#a855f7", "#22d3ee", "#facc15", "#4ade80"];

type Piece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  color: string;
  round: boolean;
};

function burst(originX: number, originY: number, colors: string[], count: number) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // A temporary full-screen canvas, removed once every piece has faded.
  const canvas = document.createElement("canvas");
  Object.assign(canvas.style, { position: "fixed", inset: "0", pointerEvents: "none", zIndex: "9999" });
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas.remove();
  ctx.scale(dpr, dpr);

  const pieces: Piece[] = Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9;
    const speed = 7 + Math.random() * 9;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 5 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.4,
      color: colors[i % colors.length],
      round: Math.random() < 0.3,
    };
  });

  let life = 0;
  const lifespan = 110;

  const tick = () => {
    life++;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalAlpha = Math.max(0, 1 - life / lifespan);
    for (const p of pieces) {
      p.vy += 0.32; // gravity
      p.vx *= 0.985; // air drag
      p.vy *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Squashing the width makes the paper look like it's flipping.
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size * Math.cos(p.rotation * 3), p.size / 2);
      }
      ctx.restore();
    }
    if (life < lifespan) requestAnimationFrame(tick);
    else canvas.remove();
  };
  requestAnimationFrame(tick);
}

export function ConfettiButton({
  children,
  colors = DEFAULT_COLORS,
  count = 90,
  onClick,
  className = "",
}: ConfettiButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, colors, count);
    onClick?.(event);
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.92 }}
      className={`rounded-full bg-gradient-to-r from-orange-400 via-rose-500 to-fuchsia-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 ${className}`}
    >
      {children}
    </motion.button>
  );
}
