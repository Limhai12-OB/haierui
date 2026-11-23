"use client";

import { NumberInput } from "@/registry/ui/number-input";

export default function NumberInputDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      <NumberInput label="Guests" defaultValue={2} min={1} max={12} />
      <NumberInput label="Budget" defaultValue={250} min={0} max={1000} step={25} format={(n) => `$${n}`} />
    </div>
  );
}
