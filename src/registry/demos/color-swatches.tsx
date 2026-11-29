"use client";

import { useState } from "react";
import { ColorSwatches } from "@/registry/ui/color-swatches";

const colors = [
  { name: "Sunset", value: "#f97316" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Sky", value: "#0ea5e9" },
  { name: "Emerald", value: "#10b981" },
  { name: "Graphite", value: "#3f3f46" },
];

export default function ColorSwatchesDemo() {
  const [value, setValue] = useState(colors[0].value);
  const name = colors.find((c) => c.value === value)?.name;

  return (
    <div className="flex flex-col items-center gap-4">
      <ColorSwatches colors={colors} defaultValue={value} onChange={setValue} label="Accent color" />
      <p className="text-sm text-zinc-500">
        Accent: <span className="font-medium text-zinc-900 dark:text-white">{name}</span>
      </p>
    </div>
  );
}
