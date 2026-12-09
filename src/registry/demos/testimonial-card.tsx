import { TestimonialCard } from "@/registry/ui/testimonial-card";

const testimonials = [
  { quote: "We replaced three internal libraries with a handful of these components. Our landing page finally feels alive.", name: "Maya Chen", role: "Design lead, Northwind" },
  { quote: "Copy, paste, ship. The code is short enough that I actually read it before it goes into production.", name: "Sokha Lim", role: "Frontend engineer" },
  { quote: "Every animation respects reduced motion. That alone saved us a week of accessibility fixes.", name: "Jonas Weber", role: "CTO, Fieldnote" },
  { quote: "The demos are so good I keep sending them to the rest of the team as inspiration.", name: "Ana Souza", role: "Product designer" },
];

export default function TestimonialCardDemo() {
  return <TestimonialCard testimonials={testimonials} />;
}
