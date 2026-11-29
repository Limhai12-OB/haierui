"use client";

import { motion } from "motion/react";
import { useId, useState, type PointerEvent } from "react";

type SparklineProps = {
  data: number[];
  width?: number;
  height?: number;
  /** Line and fill color. */
  color?: string;
  /** Shade the area under the line. */
  fill?: boolean;
  /** Formats the value shown while hovering. */
  formatValue?: (value: number) => string;
  className?: string;
};

/** A tiny line chart that draws itself in. Hover to read any point. */
export function Sparkline({
  data,
  width = 160,
  height = 48,
  color = "#f97316",
  fill = true,
  formatValue = String,
  className = "",
}: SparklineProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const gradientId = useId();
  const pad = 4;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const points = data.map((v, i) => [
    pad + (i / Math.max(1, data.length - 1)) * (width - pad * 2),
    pad + (1 - (v - min) / span) * (height - pad * 2),
  ]);
  const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${points.at(-1)![0]},${height} L${points[0][0]},${height} Z`;

  function onPointerMove(e: PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * width;
    const index = Math.round(((x - pad) / (width - pad * 2)) * (data.length - 1));
    setHovered(Math.min(data.length - 1, Math.max(0, index)));
  }

  const point = hovered === null ? null : points[hovered];

  return (
    <div className={`relative inline-block ${className}`} style={{ width, height }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Trend from ${formatValue(data[0])} to ${formatValue(data.at(-1)!)}`}
        className="overflow-visible"
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHovered(null)}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        {fill && (
          <motion.path
            d={area}
            fill={`url(#${gradientId})`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          />
        )}
        <motion.path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
        {point && (
          <>
            <line x1={point[0]} x2={point[0]} y1={0} y2={height} stroke={color} strokeOpacity={0.3} strokeDasharray="2 2" />
            <circle cx={point[0]} cy={point[1]} r={3.5} fill={color} stroke="white" strokeWidth={1.5} />
          </>
        )}
      </svg>
      {point && hovered !== null && (
        <span
          className="pointer-events-none absolute -top-7 whitespace-nowrap rounded-md bg-zinc-900 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-white dark:bg-white dark:text-zinc-900"
          style={{ left: point[0], transform: "translateX(-50%)" }}
        >
          {formatValue(data[hovered])}
        </span>
      )}
    </div>
  );
}
