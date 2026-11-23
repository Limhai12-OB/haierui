"use client";

import { useEffect, useState } from "react";
import { SplitFlap } from "@/registry/ui/split-flap";

const destinations = ["Tokyo", "Lisbon", "New York", "Phnom Penh", "Reykjavik"];

export default function SplitFlapDemo() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % destinations.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Departures · Gate 12</span>
      <SplitFlap text={destinations[index]} length={10} className="text-2xl sm:text-3xl" />
    </div>
  );
}
