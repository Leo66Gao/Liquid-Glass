import { GlassSurface } from "mizu-glass/react";

export default function Surface() {
  return (
    <GlassSurface radius={28} style={{ width: 260, padding: 24 }}>
      <strong>Pier</strong>
      <p style={{ margin: "6px 0 0" }}>Any element can be glass. This one is a card.</p>
    </GlassSurface>
  );
}
