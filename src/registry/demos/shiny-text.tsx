import { ShinyText } from "@/registry/ui/shiny-text";

export default function ShinyTextDemo() {
  return (
    <div className="space-y-3 text-center">
      <ShinyText text="Introducing HaierUI 2.0" className="text-3xl font-semibold tracking-tight" />
      <p>
        <ShinyText text="✨ New components every week" className="text-sm" duration={3} />
      </p>
    </div>
  );
}
