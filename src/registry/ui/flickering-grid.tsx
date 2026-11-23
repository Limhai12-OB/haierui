"use client";

import { useEffect, useRef, type ReactNode } from "react";

type FlickeringGridProps = {
  children?: ReactNode;
  /** Size of each square in pixels. */
  squareSize?: number;
  /** Space between squares in pixels. */
  gap?: number;
  /** Chance per second that a square picks a new brightness. */
  flickerChance?: number;
  /** Brightest a square can get, 0 to 1. */
  maxOpacity?: number;
  className?: string;
};

export function FlickeringGrid({
  children,
  squareSize = 4,
  gap = 6,
  flickerChance = 0.3,
  maxOpacity = 0.35,
  className = "",
}: FlickeringGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cell = squareSize + gap;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let opacities = new Float32Array(0);
    let frame = 0;
    let last = performance.now();
    let visible = true;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = getComputedStyle(container).color;
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          ctx.globalAlpha = opacities[c * rows + r];
          ctx.fillRect(c * cell, r * cell, squareSize, squareSize);
        }
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      opacities = Float32Array.from({ length: cols * rows }, () => Math.random() * maxOpacity);
      draw();
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (visible) {
        const chance = flickerChance * dt;
        for (let i = 0; i < opacities.length; i++) {
          if (Math.random() < chance) opacities[i] = Math.random() * maxOpacity;
        }
        draw();
      }
      frame = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    // Skip drawing while scrolled out of view.
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersectionObserver.observe(container);
    if (!reduceMotion) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [squareSize, gap, flickerChance, maxOpacity]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden text-zinc-900 dark:text-white ${className}`}>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
