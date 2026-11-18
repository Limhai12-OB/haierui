import { Highlighter } from "@/registry/ui/highlighter";

export default function HighlighterDemo() {
  return (
    <p className="max-w-md text-center text-2xl font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
      Ship <Highlighter>beautiful</Highlighter> interfaces{" "}
      <Highlighter variant="underline" delay={0.8}>
        without
      </Highlighter>{" "}
      the{" "}
      <Highlighter variant="circle" delay={1.4}>
        busywork
      </Highlighter>
      .
    </p>
  );
}
