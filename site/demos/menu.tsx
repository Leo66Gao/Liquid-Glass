import {
  GlassMenu, GlassMenuItem, GlassMenuPopup, GlassMenuSeparator, GlassMenuSubmenu, GlassMenuSubmenuPopup,
  GlassMenuSubmenuTrigger, GlassMenuTrigger,
} from "mizu-glass/react";

export default function Menu() {
  return (
    <GlassMenu>
      <GlassMenuTrigger>Options</GlassMenuTrigger>
      <GlassMenuPopup width={230}>
        <GlassMenuItem onSelect={() => console.log("rename")}>Rename</GlassMenuItem>
        <GlassMenuItem>Duplicate</GlassMenuItem>
        <GlassMenuSubmenu>
          <GlassMenuSubmenuTrigger>Share</GlassMenuSubmenuTrigger>
          <GlassMenuSubmenuPopup>
            <GlassMenuItem>Copy link</GlassMenuItem>
            <GlassMenuItem>Send to a friend</GlassMenuItem>
          </GlassMenuSubmenuPopup>
        </GlassMenuSubmenu>
        <GlassMenuSeparator />
        <GlassMenuItem destructive>Delete</GlassMenuItem>
      </GlassMenuPopup>
    </GlassMenu>
  );
}
