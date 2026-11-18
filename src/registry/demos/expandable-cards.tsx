import { ExpandableCards } from "@/registry/ui/expandable-cards";

const trips = [
  {
    id: "alps",
    title: "Swiss Alps",
    subtitle: "Hiking · 7 days",
    cover: "linear-gradient(135deg, #38bdf8, #6366f1)",
    content: "Glacier lakes, high passes and cosy mountain huts. Best from June to September.",
  },
  {
    id: "kyoto",
    title: "Kyoto",
    subtitle: "Culture · 5 days",
    cover: "linear-gradient(135deg, #fb7185, #f59e0b)",
    content: "Temples, tea houses and lantern-lit streets. Go in spring for the cherry blossoms.",
  },
  {
    id: "sahara",
    title: "Sahara",
    subtitle: "Adventure · 4 days",
    cover: "linear-gradient(135deg, #fbbf24, #ea580c)",
    content: "Camel treks over golden dunes and nights under more stars than you can count.",
  },
  {
    id: "iceland",
    title: "Iceland",
    subtitle: "Road trip · 10 days",
    cover: "linear-gradient(135deg, #2dd4bf, #0f766e)",
    content: "Waterfalls, black-sand beaches and, if you're lucky, the northern lights.",
  },
];

export default function ExpandableCardsDemo() {
  return <ExpandableCards items={trips} className="max-w-md" />;
}
