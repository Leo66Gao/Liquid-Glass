import { useState } from "react";
import { GlassButton, GlassInspector, GlassSlider } from "mizu-glass/react";

export default function Inspector() {
  const [open, setOpen] = useState(true);
  if (!open) return <GlassButton onClick={() => setOpen(true)}>Show details</GlassButton>;
  return (
    <GlassInspector title="Photo" onClose={() => setOpen(false)} style={{ width: 280 }}>
      <label>
        Exposure
        <GlassSlider aria-label="Exposure" defaultValue={40} />
      </label>
    </GlassInspector>
  );
}
