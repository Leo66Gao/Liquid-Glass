import { GlassContextMenu, GlassContextMenuTrigger, GlassMenuItem, GlassMenuPopup } from "mizu-glass/react";

export default function ContextMenu() {
  return (
    <GlassContextMenu>
      <GlassContextMenuTrigger style={{ padding: "28px 36px", borderRadius: 20, background: "Canvas", color: "CanvasText" }}>
        Right-click me, or hold with a finger
      </GlassContextMenuTrigger>
      <GlassMenuPopup width={200}>
        <GlassMenuItem>Copy</GlassMenuItem>
        <GlassMenuItem>Share</GlassMenuItem>
        <GlassMenuItem destructive>Delete</GlassMenuItem>
      </GlassMenuPopup>
    </GlassContextMenu>
  );
}
