import { Breadcrumbs } from "@/registry/ui/breadcrumbs";

export default function BreadcrumbsDemo() {
  return (
    <Breadcrumbs
      items={[
        { label: "Home", href: "#" },
        { label: "Projects", href: "#" },
        { label: "Haier UI", href: "#" },
        { label: "Components", href: "#" },
        { label: "Navigation", href: "#" },
        { label: "Breadcrumbs" },
      ]}
    />
  );
}
