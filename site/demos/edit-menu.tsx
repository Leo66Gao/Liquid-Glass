import { useState } from "react";
import { GlassButton, GlassEditMenu, GlassEditMenuItem } from "mizu-glass/react";

export default function EditMenu() {
  const [at, setAt] = useState<DOMRect | null>(null);
  return (
    <>
      <GlassButton onClick={(event) => setAt(event.currentTarget.getBoundingClientRect())}>Select text</GlassButton>
      <GlassEditMenu open={at !== null} onOpenChange={(open) => !open && setAt(null)} at={at ?? { x: 0, y: 0 }}>
        <GlassEditMenuItem>Cut</GlassEditMenuItem>
        <GlassEditMenuItem>Copy</GlassEditMenuItem>
        <GlassEditMenuItem>Paste</GlassEditMenuItem>
      </GlassEditMenu>
    </>
  );
}
