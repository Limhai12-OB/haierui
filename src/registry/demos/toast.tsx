"use client";

import { Toaster, toast } from "@/registry/ui/toast";

const save = () => new Promise((resolve) => setTimeout(resolve, 2000));

const buttons = [
  { label: "Default", run: () => toast("Event created", { description: "Friday, 10:00 AM" }) },
  { label: "Success", run: () => toast.success("Changes saved") },
  { label: "Error", run: () => toast.error("Couldn't upload file", { description: "The file is over 10 MB." }) },
  { label: "Warning", run: () => toast.warning("Storage almost full") },
  { label: "Info", run: () => toast.info("New version available") },
  {
    label: "Action",
    run: () => toast("Message archived", { action: { label: "Undo", onClick: () => toast.success("Restored") } }),
  },
  {
    label: "Promise",
    run: () => toast.promise(save(), { loading: "Saving…", success: "Saved to cloud", error: "Save failed" }),
  },
];

export default function ToastDemo() {
  return (
    <>
      <div className="flex max-w-md flex-wrap justify-center gap-2">
        {buttons.map((b) => (
          <button
            key={b.label}
            type="button"
            onClick={b.run}
            className="rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-1.5 text-sm text-zinc-800 dark:text-zinc-200 transition hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white"
          >
            {b.label}
          </button>
        ))}
      </div>
      {/* Render once in your root layout. */}
      <Toaster position="bottom-right" />
    </>
  );
}
