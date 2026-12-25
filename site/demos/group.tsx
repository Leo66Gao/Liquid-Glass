import { useState } from "react";
import { GlassButton, GlassGroup, GlassSlider } from "liquidui/react";

export default function Group() {
  const [gap, setGap] = useState(6);
  return (
    <div style={{ display: "grid", gap: 40, justifyItems: "center" }}>
      <GlassGroup spacing={40} style={{ display: "flex", gap }}>
        <GlassButton>Cut</GlassButton>
        <GlassButton>Copy</GlassButton>
        <GlassButton>Paste</GlassButton>
      </GlassGroup>
      <GlassSlider aria-label="Distance" min={0} max={60} value={gap} onValueChange={setGap} style={{ width: 240 }} />
    </div>
  );
}
