import { useState } from "react";
import { GlassButton, GlassMorph } from "mizu-glass/react";

export default function Morph() {
  const [expanded, setExpanded] = useState(false);
  return (
    <GlassMorph expanded={expanded} spacing={20} gap={24}>
      <GlassButton onClick={() => setExpanded(!expanded)}>{expanded ? "Less" : "More"}</GlassButton>
      <GlassButton>Copy</GlassButton>
      <GlassButton>Share</GlassButton>
    </GlassMorph>
  );
}
