"use client";

import { useState } from "react";
import { StarRating } from "@/registry/ui/star-rating";

const labels = ["", "Terrible", "Bad", "Okay", "Good", "Amazing!"];

export default function StarRatingDemo() {
  const [rating, setRating] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <StarRating value={rating} onChange={setRating} />
      <p className="h-5 text-sm font-medium text-zinc-600 dark:text-zinc-400">{labels[rating] || "Tap a star to rate"}</p>
    </div>
  );
}
