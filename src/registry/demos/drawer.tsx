"use client";

import { useState } from "react";
import { Drawer } from "@/registry/ui/drawer";

export default function DrawerDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        Open drawer
      </button>
      <Drawer open={open} onOpenChange={setOpen} title="Share this project">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Drag the sheet down, tap outside or press Escape to close it.</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {["Copy link", "Email", "Embed"].map((action) => (
            <button
              key={action}
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-zinc-200 py-3 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/5"
            >
              {action}
            </button>
          ))}
        </div>
      </Drawer>
    </>
  );
}
