"use client";

import { motion } from "motion/react";
import { useId, useState, type PointerEvent } from "react";

type Datum = { label: string; value: number };

type LineChartProps = {
  data: Datum[];
  /** Chart height in pixels. */
  height?: number;
  formatValue?: (value: number) => string;
  className?: string;
};

// Smooth curve through points (Catmull-Rom converted to cubic Béziers).
function smoothPath(points: [number, number][]) {
  if (points.length < 2) return "";
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i - 1] ?? points[i];
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const [x3, y3] = points[i + 2] ?? points[i + 1];
    d += ` C ${x1 + (x2 - x0) / 6} ${y1 + (y2 - y0) / 6}, ${x2 - (x3 - x1) / 6} ${y2 - (y3 - y1) / 6}, ${x2} ${y2}`;
  }
  return d;
}

export function LineChart({
  data,
  height = 200,
  formatValue = (v) => v.toLocaleString("en-US"),
  className = "",
}: LineChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const gradientId = `line-fill-${uid}`;
  const clipId = `line-clip-${uid}`;

  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  // Coordinates in a 0–100 box, with padding so the line never touches the edges.
  const points = values.map((v, i): [number, number] => [
    data.length > 1 ? (i / (data.length - 1)) * 100 : 50,
    90 - ((v - min) / range) * 80,
  ]);
  const line = smoothPath(points);
  const area = `${line} L 100 100 L 0 100 Z`;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setHovered(Math.round(ratio * (data.length - 1)));
  }

  const point = hovered !== null ? points[hovered] : null;

  return (
    <div className={`w-full ${className}`}>
      <div className="relative" style={{ height }} onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
            </linearGradient>
            {/* The line is revealed left-to-right by growing this clip.
                (pathLength + non-scaling strokes render dashed in some browsers.) */}
            <clipPath id={clipId}>
              <motion.rect
                x="-5"
                y="-10"
                height="120"
                initial={{ width: 0 }}
                whileInView={{ width: 110 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            </clipPath>
          </defs>
          <motion.path
            d={area}
            fill={`url(#${gradientId})`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
          <path
            d={line}
            fill="none"
            stroke="#f97316"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            clipPath={`url(#${clipId})`}
          />
        </svg>

        {point && hovered !== null && (
          <>
            <div className="pointer-events-none absolute inset-y-0 w-px bg-zinc-300 dark:bg-white/20" style={{ left: `${point[0]}%` }} />
            <motion.div
              className="pointer-events-none absolute -ml-[6px] -mt-[6px] size-3 rounded-full border-2 border-white bg-orange-500 shadow dark:border-zinc-950"
              animate={{ left: `${point[0]}%`, top: `${point[1]}%` }}
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            />
            <motion.div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-zinc-900 px-2 py-1 text-xs font-medium text-white dark:bg-white dark:text-zinc-900"
              animate={{ left: `${point[0]}%`, top: `calc(${point[1]}% - 10px)` }}
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            >
              {data[hovered].label}: {formatValue(data[hovered].value)}
            </motion.div>
          </>
        )}
      </div>
      <div className="mt-2 flex justify-between">
        {data.map((d, i) => (
          <span key={d.label} className={`text-xs transition-colors ${hovered === i ? "text-zinc-900 dark:text-white" : "text-zinc-500"}`}>
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
