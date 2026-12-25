import { GlassText } from "liquidui/react";

export default function Text() {
  return (
    <GlassText as="time" style={{ fontSize: "clamp(96px, 26vw, 200px)", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.045em", color: "white" }}>
      9:41
    </GlassText>
  );
}
