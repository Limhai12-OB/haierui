import { CopyButton } from "./copy-button";

type CodeBlockProps = {
  code: string;
  /** Pre-highlighted HTML produced by scripts/build-registry.mjs. */
  html: string;
  title?: string;
  className?: string;
};

export function CodeBlock({ code, html, title, className = "" }: CodeBlockProps) {
  return (
    <div className={`overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 px-4 py-2">
        <span className="truncate font-mono text-xs text-zinc-600 dark:text-zinc-400">{title}</span>
        <CopyButton value={code} />
      </div>
      <div
        className="code-html max-h-[520px] overflow-auto"
        // Safe: generated at build time from our own source files.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
