import { CopyButton } from "@/registry/ui/copy-button";

export default function CopyButtonDemo() {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-2 pl-4 dark:border-white/10 dark:bg-zinc-900">
      <code className="font-mono text-sm text-zinc-700 dark:text-zinc-300">npm i motion</code>
      <CopyButton value="npm i motion" />
    </div>
  );
}
