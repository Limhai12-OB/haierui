import { PricingCard } from "@/registry/ui/pricing-card";

export default function PricingCardDemo() {
  return <PricingCard plan="Pro" monthly={24} yearly={19} features={["Unlimited projects", "Priority support", "Custom domains"]} />;
}
