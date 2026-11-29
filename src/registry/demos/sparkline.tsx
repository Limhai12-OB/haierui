import { Sparkline } from "@/registry/ui/sparkline";

const metrics = [
  { label: "Revenue", value: "$48.2k", change: "+12.4%", up: true, color: "#f97316", data: [22, 25, 24, 28, 31, 29, 34, 38, 36, 41, 45, 48] },
  { label: "Churn", value: "2.1%", change: "−0.6%", up: false, color: "#8b5cf6", data: [3.4, 3.1, 3.3, 2.9, 2.8, 2.9, 2.6, 2.5, 2.4, 2.3, 2.2, 2.1] },
];

export default function SparklineDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      {metrics.map((m) => (
        <div key={m.label} className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-500">{m.label}</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-semibold text-zinc-900 dark:text-white">{m.value}</span>
            <span className={`text-xs font-medium ${m.up ? "text-emerald-600" : "text-violet-600 dark:text-violet-400"}`}>{m.change}</span>
          </div>
          <Sparkline data={m.data} color={m.color} width={200} height={44} className="mt-4" />
        </div>
      ))}
    </div>
  );
}
