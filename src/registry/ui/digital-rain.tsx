"use client";

import { useEffect, useRef, type ReactNode } from "react";

type DigitalRainProps = {
  children?: ReactNode;
  /** Glyph size in pixels. Also sets the column width. */
  fontSize?: number;
  /** Speed multiplier. */
  speed?: number;
  /** Characters the rain is made of. */
  characters?: string;
  className?: string;
};

const DEFAULT_CHARACTERS = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/{}";

export function DigitalRain({ children, fontSize = 14, speed = 1, characters = DEFAULT_CHARACTERS, className = "" }: DigitalRainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    const glyphs = Array.from(characters);
    const pick = () => glyphs[Math.floor(Math.random() * glyphs.length)];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const columns = Math.ceil(width / fontSize);
      // Keep existing drops; new columns start at a random row so the rain is
      // already falling on the first frame.
      drops = Array.from({ length: columns }, (_, i) => drops[i] ?? Math.random() * (height / fontSize));
      // Resizing clears the canvas, so redraw the still frame for reduced motion.
      if (reduceMotion) for (let i = 0; i < 24; i++) step();
    };

    const step = () => {
      const ink = getComputedStyle(container).color;
      // Fade what's already drawn instead of painting a background color,
      // so the canvas stays transparent and works on any theme.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.fillStyle = ink;

      drops.forEach((y, i) => {
        const x = i * fontSize + fontSize / 2;
        ctx.globalAlpha = 0.35 + Math.random() * 0.65;
        ctx.fillText(pick(), x, y * fontSize);
        if (y * fontSize > height && Math.random() > 0.975) drops[i] = 0;
        else drops[i] = y + 1;
      });
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      // About 20 steps per second at speed 1.
      if (now - last > 50 / speed) {
        last = now;
        step();
      }
      frame = requestAnimationFrame(loop);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    if (!reduceMotion) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [fontSize, speed, characters]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden text-orange-500 dark:text-orange-400 ${className}`}>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
