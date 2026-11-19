"use client";

import { useState } from "react";
import { Stepper } from "@/registry/ui/stepper";

const steps = ["Cart", "Shipping", "Payment", "Review"];
const button =
  "rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-40 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800";

export default function StepperDemo() {
  const [current, setCurrent] = useState(1);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <Stepper steps={steps} current={current} />
      <div className="flex gap-2">
        <button type="button" className={button} disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
          Back
        </button>
        <button type="button" className={button} disabled={current === steps.length} onClick={() => setCurrent((c) => c + 1)}>
          {current >= steps.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
