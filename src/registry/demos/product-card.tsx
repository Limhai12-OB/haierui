import { ProductCard } from "@/registry/ui/product-card";

export default function ProductCardDemo() {
  return (
    <ProductCard
      name="Everyday Tote"
      price="$68"
      tag="New"
      colors={[
        { name: "Tangerine", value: "#f97316" },
        { name: "Sage", value: "#6b9080" },
        { name: "Ink", value: "#334155" },
        { name: "Sand", value: "#d6b88a" },
      ]}
    />
  );
}
