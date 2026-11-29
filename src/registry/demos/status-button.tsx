"use client";

import { useRef } from "react";
import { StatusButton } from "@/registry/ui/status-button";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function StatusButtonDemo() {
  const attempts = useRef(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <StatusButton
        onClick={async () => {
          await wait(1200);
          // Every third save fails so you can see the error state.
          attempts.current += 1;
          if (attempts.current % 3 === 0) throw new Error("Network error");
        }}
      >
        Save changes
      </StatusButton>
      <p className="text-xs text-zinc-500">Every third click fails.</p>
    </div>
  );
}
