"use client";

import { useState } from "react";
import { IslandToast, type IslandMessage } from "@/registry/ui/island-toast";

const messages: { label: string; message: IslandMessage }[] = [
  { label: "Headphones", message: { icon: "🎧", title: "Headphones connected", description: "Battery 87%" } },
  { label: "Payment", message: { icon: "💳", title: "Payment sent", description: "$42.00 to Sam" } },
  { label: "Silent", message: { icon: "🔕", title: "Silent mode on" } },
];

export default function IslandToastDemo() {
  const [message, setMessage] = useState<IslandMessage | null>(null);

  return (
    <div className="flex flex-col items-center gap-10">
      <IslandToast message={message} onDismiss={() => setMessage(null)} />
      <div className="flex flex-wrap justify-center gap-2">
        {messages.map((m) => (
          <button
            key={m.label}
            type="button"
            onClick={() => setMessage(m.message)}
            className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
