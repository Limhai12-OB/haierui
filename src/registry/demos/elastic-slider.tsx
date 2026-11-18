import { ElasticSlider } from "@/registry/ui/elastic-slider";

const icon = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export default function ElasticSliderDemo() {
  return (
    <ElasticSlider
      label="Volume"
      defaultValue={60}
      leftIcon={icon("M11 5 6 9H2v6h4l5 4z")}
      rightIcon={icon("M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14")}
    />
  );
}
