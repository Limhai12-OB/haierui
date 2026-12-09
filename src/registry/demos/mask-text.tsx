import { MaskText } from "@/registry/ui/mask-text";

export default function MaskTextDemo() {
  return (
    <MaskText
      text="Ideas are cheap."
      revealText="Shipping is hard."
      className="max-w-lg px-4 py-6 text-center text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
    />
  );
}
