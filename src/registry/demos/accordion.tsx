import { Accordion } from "@/registry/ui/accordion";

const faqs = [
  {
    id: "free",
    title: "Is it free to use?",
    content: "Yes. Copy any component into personal or commercial projects, no attribution needed.",
  },
  {
    id: "deps",
    title: "What do I need installed?",
    content: "React, Tailwind CSS, and the motion package. That's it.",
  },
  {
    id: "customize",
    title: "Can I customize the styles?",
    content: "Absolutely. The code lives in your project, so change anything you like.",
  },
];

export default function AccordionDemo() {
  return <Accordion items={faqs} defaultOpen={["free"]} className="max-w-md" />;
}
