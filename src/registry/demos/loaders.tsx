import { Loader } from "@/registry/ui/loaders";

const variants = ["dots", "spinner", "bars", "pulse", "orbit"] as const;

export default function LoadersDemo() {
  return (
    <div className="grid grid-cols-3 gap-8 sm:grid-cols-5">
      {variants.map((variant, i) => (
        <div key={variant} className="flex flex-col items-center gap-3">
          <div className="grid h-8 place-items-center">
            <Loader variant={variant} className={i % 2 ? "text-orange-500" : undefined} />
          </div>
          <span className="text-xs text-zinc-500">{variant}</span>
        </div>
      ))}
    </div>
  );
}
