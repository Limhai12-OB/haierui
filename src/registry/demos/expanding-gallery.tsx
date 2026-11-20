import { ExpandingGallery } from "@/registry/ui/expanding-gallery";

export default function ExpandingGalleryDemo() {
  return (
    <ExpandingGallery
      className="max-w-lg"
      items={[
        { title: "Desert dusk", subtitle: "Sahara, Morocco", className: "bg-gradient-to-br from-orange-300 via-orange-500 to-rose-700" },
        { title: "Deep lagoon", subtitle: "Palawan, Philippines", className: "bg-gradient-to-br from-cyan-300 via-sky-500 to-indigo-700" },
        { title: "Northern lights", subtitle: "Tromsø, Norway", className: "bg-gradient-to-br from-emerald-300 via-teal-600 to-slate-900" },
        { title: "Cherry season", subtitle: "Kyoto, Japan", className: "bg-gradient-to-br from-pink-200 via-fuchsia-400 to-purple-700" },
      ]}
    />
  );
}
