import { StackedCards } from "@/registry/ui/stacked-cards";

const cards = [
  { title: "Design review", time: "Mon · 10:00", color: "bg-orange-500" },
  { title: "Ship v2.0", time: "Wed · 14:30", color: "bg-pink-500" },
  { title: "Team lunch", time: "Thu · 12:00", color: "bg-violet-500" },
  { title: "Retro", time: "Fri · 16:00", color: "bg-sky-500" },
];

export default function StackedCardsDemo() {
  return (
    <div className="flex flex-col items-center gap-6 py-6">
      <StackedCards
        cards={cards.map((card) => (
          <div key={card.title} className="flex h-full flex-col justify-between p-5">
            <span className={`size-8 rounded-lg ${card.color}`} />
            <div>
              <p className="font-semibold text-zinc-900 dark:text-white">{card.title}</p>
              <p className="text-sm text-zinc-500">{card.time}</p>
            </div>
          </div>
        ))}
      />
      <p className="text-xs text-zinc-500">Hover to fan out, click for the next card.</p>
    </div>
  );
}
