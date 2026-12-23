import { GlassSheet, GlassSheetClose, GlassSheetPopup, GlassSheetTitle, GlassSheetTrigger } from "mizu-glass/react";

export default function Sheet() {
  return (
    <GlassSheet>
      <GlassSheetTrigger>Details</GlassSheetTrigger>
      <GlassSheetPopup detents={[0.5, 1]}>
        <GlassSheetTitle>Pier at dusk</GlassSheetTitle>
        <p>Drag the handle up for the whole height, or down to close.</p>
        <GlassSheetClose>Done</GlassSheetClose>
      </GlassSheetPopup>
    </GlassSheet>
  );
}
