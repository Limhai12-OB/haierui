import { ResizablePanels } from "@/registry/ui/resizable-panels";

const panel = "flex h-full flex-col justify-between p-4 text-sm";

export default function ResizablePanelsDemo() {
  return (
    <ResizablePanels
      defaultSizes={[25, 50, 25]}
      className="h-64 w-full rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-900"
    >
      <div className={`${panel} bg-zinc-50 dark:bg-white/[0.03]`}>
        <span className="font-semibold text-zinc-900 dark:text-white">Files</span>
        <span className="text-zinc-500">Drag the handles</span>
      </div>
      <div className={panel}>
        <span className="font-semibold text-zinc-900 dark:text-white">Editor</span>
        <span className="text-zinc-500">Double-click a handle to reset</span>
      </div>
      <div className={`${panel} bg-zinc-50 dark:bg-white/[0.03]`}>
        <span className="font-semibold text-zinc-900 dark:text-white">Preview</span>
        <span className="text-zinc-500">Arrow keys work too</span>
      </div>
    </ResizablePanels>
  );
}
