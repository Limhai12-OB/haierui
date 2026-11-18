"use client";

import { useEffect, useRef, type ReactNode } from "react";

type DotGridProps = {
  children?: ReactNode;
  /** Space between dots in pixels. */
  gap?: number;
  /** Dot radius in pixels. */
  dotSize?: number;
  /** Color of resting dots. Defaults to the text color (set via className). */
  color?: string;
  /** Color of dots near the pointer. */
  activeColor?: string;
  /** Reach of the pointer effect in pixels. */
  radius?: number;
  className?: string;
};

export function DotGrid({
  children,
  gap = 22,
  dotSize = 1.4,
  color,
  activeColor = "#fb923c",
  radius = 130,
  className = "",
}: DotGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    const OFF = -10000;
    const pointer = { x: OFF, y: OFF };
    const glow = { x: OFF, y: OFF };
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = OFF;
      pointer.y = OFF;
    };

    const draw = () => {
      // Ease the glow toward the pointer; jump when entering or leaving.
      if (pointer.x === OFF || glow.x === OFF) {
        glow.x = pointer.x;
        glow.y = pointer.y;
      } else {
        glow.x += (pointer.x - glow.x) * 0.18;
        glow.y += (pointer.y - glow.y) * 0.18;
      }

      // Read the theme color each frame so light/dark switches apply instantly.
      const restColor = color ?? getComputedStyle(container).color;
      ctx.clearRect(0, 0, width, height);
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          const dist = Math.hypot(x - glow.x, y - glow.y);
          const t = Math.max(0, 1 - dist / radius); // 1 at the pointer, 0 outside
          const push = t * 7;
          const a = Math.atan2(y - glow.y, x - glow.x);
          ctx.beginPath();
          ctx.arc(x + Math.cos(a) * push, y + Math.sin(a) * push, dotSize + t * dotSize * 1.6, 0, Math.PI * 2);
          ctx.fillStyle = t > 0 ? activeColor : restColor;
          ctx.globalAlpha = t > 0 ? 0.2 + t * 0.8 : 1;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, [gap, dotSize, color, activeColor, radius]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden text-zinc-900/15 dark:text-white/15 ${className}`}>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
