import { GlassPopover, GlassPopoverPopup, GlassPopoverTitle, GlassPopoverTrigger, GlassSlider } from "mizu-glass/react";

export default function Popover() {
  return (
    <GlassPopover>
      <GlassPopoverTrigger>Brightness</GlassPopoverTrigger>
      <GlassPopoverPopup width={260}>
        <GlassPopoverTitle>Brightness</GlassPopoverTitle>
        <GlassSlider aria-label="Brightness" defaultValue={70} />
      </GlassPopoverPopup>
    </GlassPopover>
  );
}
