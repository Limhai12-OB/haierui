"use client";

import { useState } from "react";
import { HoldButton } from "@/registry/ui/hold-button";

export default function HoldButtonDemo() {
  const [deleted, setDeleted] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <HoldButton onConfirm={() => setDeleted((n) => n + 1)} confirmedLabel="Deleted ✓">
        Hold to delete
      </HoldButton>
      <p className="text-xs text-zinc-500">Confirmed {deleted} time{deleted === 1 ? "" : "s"}</p>
    </div>
  );
}
