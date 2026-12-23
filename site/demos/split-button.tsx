import { GlassMenuItem, GlassSplitButton } from "mizu-glass/react";

export default function SplitButton() {
  return (
    <GlassSplitButton label="Save" menuLabel="More ways to save" onAction={() => console.log("saved")}>
      <GlassMenuItem>Save a copy</GlassMenuItem>
      <GlassMenuItem>Save to Photos</GlassMenuItem>
    </GlassSplitButton>
  );
}
