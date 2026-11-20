"use client";

import { useState } from "react";
import { Gauge } from "@/registry/ui/gauge";

export default function GaugeDemo() {
  const [value, setValue] = useState(72);

  return (
    <div className="flex flex-col items-center gap-3">
      <Gauge value={value} label="CPU load" unit="%" size={200} />
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-label="CPU load"
        className="mt-6 w-48 accent-orange-500"
      />
    </div>
  );
}
