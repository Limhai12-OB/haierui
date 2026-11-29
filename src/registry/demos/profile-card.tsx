import { ProfileCard } from "@/registry/ui/profile-card";

export default function ProfileCardDemo() {
  return (
    <ProfileCard
      name="Sophea Chan"
      role="Product designer · Phnom Penh"
      followers={1299}
      stats={[
        { label: "Posts", value: "248" },
        { label: "Following", value: "312" },
      ]}
    />
  );
}
