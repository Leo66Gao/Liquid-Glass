import { GlassToolbar, GlassToolbarButton, GlassToolbarSeparator, GlassToolbarSpacer } from "mizu-glass/react";

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export default function Toolbar() {
  return (
    <GlassToolbar aria-label="Photo">
      <GlassToolbarButton aria-label="Back">{icon("m14.5 5-7 7 7 7")}</GlassToolbarButton>
      <GlassToolbarSeparator />
      <GlassToolbarButton aria-label="Forward">{icon("m9.5 5 7 7-7 7")}</GlassToolbarButton>
      <GlassToolbarSpacer sizing="fixed" />
      <GlassToolbarButton aria-label="Add">{icon("M12 5v14M5 12h14")}</GlassToolbarButton>
    </GlassToolbar>
  );
}
