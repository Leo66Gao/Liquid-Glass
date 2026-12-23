import { useState } from "react";
import { GlassGroup, GlassSlider, GlassSurface } from "mizu-glass/react";

export default function Group() {
  const [gap, setGap] = useState(6);
  return (
    <div style={{ display: "grid", gap: 40, justifyItems: "center" }}>
      <GlassGroup spacing={40} style={{ display: "flex", gap }}>
        <GlassSurface radius="capsule" style={{ width: 96, height: 96 }} />
        <GlassSurface radius="capsule" style={{ width: 96, height: 96 }} />
      </GlassGroup>
      <GlassSlider aria-label="Distance" min={0} max={60} value={gap} onValueChange={setGap} style={{ width: 240 }} />
    </div>
  );
}
