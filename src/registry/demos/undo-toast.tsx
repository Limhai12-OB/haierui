"use client";

import { useState } from "react";
import { UndoToast } from "@/registry/ui/undo-toast";

export default function UndoToastDemo() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("design-final-v3.fig");

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/60 px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300">
        📄 {status}
        <button
          type="button"
          disabled={open || status === "Deleted"}
          onClick={() => {
            setOpen(true);
            setStatus("design-final-v3.fig");
          }}
          className="rounded-md bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/25 disabled:opacity-40"
        >
          Delete
        </button>
      </div>
      <div className="h-12">
        <UndoToast
          open={open}
          message="File moved to trash"
          onUndo={() => setOpen(false)}
          onExpire={() => {
            setOpen(false);
            setStatus("Deleted");
            setTimeout(() => setStatus("design-final-v3.fig"), 1500);
          }}
        />
      </div>
    </div>
  );
}
