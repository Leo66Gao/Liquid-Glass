import { useState } from "react";
import { GlassSegmented, GlassSegmentedItem } from "mizu-glass/react";

export default function Segmented() {
  const [view, setView] = useState("day");
  return (
    <GlassSegmented kind="radio" aria-label="View" value={view} onValueChange={setView} style={{ width: 300 }}>
      <GlassSegmentedItem value="day">Day</GlassSegmentedItem>
      <GlassSegmentedItem value="week">Week</GlassSegmentedItem>
      <GlassSegmentedItem value="month">Month</GlassSegmentedItem>
    </GlassSegmented>
  );
}
