import { GlassSelect, GlassSelectOption, GlassSelectPopup, GlassSelectTrigger } from "mizu-glass/react";

export default function Select() {
  return (
    <GlassSelect defaultValue="summit">
      <GlassSelectTrigger aria-label="Photo" />
      <GlassSelectPopup>
        <GlassSelectOption value="pier">Pier</GlassSelectOption>
        <GlassSelectOption value="summit">Summit</GlassSelectOption>
        <GlassSelectOption value="cove">Cove</GlassSelectOption>
        <GlassSelectOption value="stars" disabled>Stars</GlassSelectOption>
      </GlassSelectPopup>
    </GlassSelect>
  );
}
