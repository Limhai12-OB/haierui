"use client";

import { useState } from "react";
import { Alert } from "@/registry/ui/alert";

export default function AlertDemo() {
  const [round, setRound] = useState(0);

  return (
    <div className="w-full max-w-sm">
      {/* Changing the key brings dismissed alerts back. */}
      <div key={round}>
        <Alert variant="success" title="Deployment complete" dismissible>
          Your site is live on the edge.
        </Alert>
        <Alert variant="warning" title="Usage at 80%" dismissible>
          You&apos;re close to this month&apos;s limit.
        </Alert>
        <Alert variant="error" title="Payment failed" dismissible gap={0} />
      </div>
      <button
        type="button"
        onClick={() => setRound((r) => r + 1)}
        className="mt-4 text-xs font-medium text-zinc-500 underline-offset-4 hover:text-zinc-900 hover:underline dark:hover:text-white"
      >
        Reset alerts
      </button>
    </div>
  );
}
