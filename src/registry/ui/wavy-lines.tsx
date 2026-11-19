"use client";

import { useEffect, useRef, type ReactNode } from "react";

type WavyLinesProps = {
  children?: ReactNode;
  /** Number of lines in the ribbon. */
  lines?: number;
  /** Max wave height in pixels. */
  amplitude?: number;
  /** Speed multiplier. */
  speed?: number;
  /** Gradient colors along each line. */
  colors?: string[];
  className?: string;
};

const DEFAULT_COLORS = ["#fb923c", "#f43f5e", "#a855f7"];

export function WavyLines({
  children,
  lines = 14,
  amplitude = 48,
  speed = 1,
  colors = DEFAULT_COLORS,
  className = "",
}: WavyLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    const start = performance.now();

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

    const draw = (now: number) => {
      const t = ((now - start) / 1000) * speed;
      ctx.clearRect(0, 0, width, height);

      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      colors.forEach((c, i) => gradient.addColorStop(i / Math.max(colors.length - 1, 1), c));
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;

      for (let i = 0; i < lines; i++) {
        const phase = i * 0.35;
        // Each line breathes with its own slowly changing amplitude.
        const amp = amplitude * (0.55 + 0.45 * Math.sin(t * 0.6 + i * 0.5));
        ctx.globalAlpha = 0.15 + (i / lines) * 0.6;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 6) {
          const nx = x / width;
          const y =
            height / 2 +
            Math.sin(nx * Math.PI * 2 + t + phase) * amp +
            Math.sin(nx * Math.PI * 4 - t * 0.7 + phase) * amp * 0.25;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [lines, amplitude, speed, colors]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
