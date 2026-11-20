import { ContributionGraph } from "@/registry/ui/contribution-graph";

// Deterministic sample data (same on server and client): 18 weeks of activity
// with quieter weekends and a few busy streaks.
const START = Date.UTC(2026, 6, 5); // a Sunday
const data = Array.from({ length: 18 * 7 }, (_, i) => {
  const weekday = i % 7;
  const wave = Math.sin(i / 9) + Math.sin(i / 3.3) * 0.6;
  const base = weekday === 0 || weekday === 6 ? 0.4 : 2.2;
  const count = Math.max(0, Math.round(base + wave * 2.4 + ((i * 37) % 5) - 1.5));
  return { date: new Date(START + i * 86_400_000).toISOString().slice(0, 10), count };
});

export default function ContributionGraphDemo() {
  return <ContributionGraph data={data} cellSize={13} />;
}
