import { GlassButton, GlassToggleButton } from "mizu-glass/react";

export default function Buttons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
      <GlassButton>Cancel</GlassButton>
      <GlassButton variant="prominent">Continue</GlassButton>
      <GlassButton tint="#ff3b30">Delete</GlassButton>
      <GlassToggleButton defaultPressed>Bold</GlassToggleButton>
    </div>
  );
}
