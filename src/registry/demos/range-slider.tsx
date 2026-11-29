"use client";

import { useState } from "react";
import { RangeSlider } from "@/registry/ui/range-slider";

const price = (v: number) => `$${v}`;

export default function RangeSliderDemo() {
  const [range, setRange] = useState<[number, number]>([120, 640]);

  return (
    <div className="w-full max-w-sm">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-zinc-900 dark:text-white">Price range</span>
        <span className="text-sm tabular-nums text-zinc-500">
          {price(range[0])} – {price(range[1])}
        </span>
      </div>
      <RangeSlider
        min={0}
        max={1000}
        step={10}
        defaultValue={range}
        onChange={setRange}
        formatValue={price}
        labels={["Minimum price", "Maximum price"]}
      />
    </div>
  );
}
