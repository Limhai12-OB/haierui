"use client";

import { MorphButton } from "@/registry/ui/morph-button";

export default function MorphButtonDemo() {
  return <MorphButton onSubmit={() => new Promise((resolve) => setTimeout(resolve, 900))} />;
}
