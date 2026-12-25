import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ComponentPropsWithRef } from "react";
import { createPortal } from "react-dom";
import type { Appearance, MaterialKind } from "../protocol";
import { ActionButton } from "./button";
import { GroupContext, SceneContext, useIsomorphicLayoutEffect, useMergedRef } from "./hooks";
import { fixedContainer, frameOf, intoFrame } from "./fixed-frame";
import { GlassSurface } from "./surface";

/** How far the bar stays from what it is about, and from the screen's edges, px (iOS 27.3). */
const GAP = 15;
const EDGE = 16;

export interface GlassEditMenuProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
  /** Whether it shows. */
  open: boolean;
  /** Called when it asks to close. */
  onOpenChange?: (open: boolean) => void;
  /**
   * What it is about, in viewport px: a selection's `getBoundingClientRect()`, or a point. The bar
   * opens above it, or below where there is no room.
   */
  at: { readonly x: number; readonly y: number; readonly width?: number; readonly height?: number };
  /** Default: the scene's material. */
  material?: MaterialKind;
  /** Light or dark whatever the scene is. Default: the scene's. */
  appearance?: Appearance;
}

const Close = createContext<(() => void) | null>(null);

/** An iPhone's bar of text actions over a selection: Cut, Copy, Paste. */
export function GlassEditMenu({ open, ...props }: GlassEditMenuProps) {
  const scene = useContext(SceneContext);
  const target = scene?.root ?? (typeof document === "undefined" ? null : document.body);
  if (!open || !target) return null;
  return createPortal(
    <GroupContext value={null}>
      <Bar {...props} />
    </GroupContext>,
    target,
  );
}

function Bar({
  onOpenChange,
  at,
  ref,
  style,
  children,
  ...props
}: Omit<GlassEditMenuProps, "open">) {
  const [bar, setBar] = useState<HTMLDivElement | null>(null);
  const merged = useMergedRef<HTMLDivElement>(setBar, ref);
  const change = useRef(onOpenChange);
  useIsomorphicLayoutEffect(() => {
    change.current = onOpenChange;
  });
  const { x, y, width = 0, height = 0 } = at;
  useIsomorphicLayoutEffect(() => {
    if (!bar) return;
    const frame = frameOf(fixedContainer(bar));
    const box = intoFrame(frame, { left: x, top: y, width, height });
    const left = box.x + box.width / 2 - bar.offsetWidth / 2;
    const above = box.y - GAP - bar.offsetHeight;
    bar.style.left = `${Math.max(EDGE, Math.min(left, frame.width - EDGE - bar.offsetWidth))}px`;
    bar.style.top = `${above >= EDGE ? above : box.y + box.height + GAP}px`;
  }, [bar, x, y, width, height, children]);
  useEffect(() => {
    if (!bar) return;
    const outside = (event: Event) => {
      if (!(event.target instanceof Node && bar.contains(event.target))) change.current?.(false);
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) change.current?.(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [bar]);
  return (
    <GlassSurface
      floating
      role="toolbar"
      aria-label="Edit"
      {...props}
      ref={merged}
      radius="capsule"
      data-lg-edit-menu=""
      style={{ position: "fixed", left: 0, top: 0, zIndex: 47, ...style }}
    >
      <Close value={() => onOpenChange?.(false)}>{children}</Close>
    </GlassSurface>
  );
}

export interface GlassEditMenuItemProps extends Omit<ComponentPropsWithRef<"button">, "onSelect"> {
  onSelect?: () => void;
}

/** One action of the bar. Choosing it keeps the page's selection and closes the bar. */
export function GlassEditMenuItem({ onSelect, onClick, onPointerDown, ...props }: GlassEditMenuItemProps) {
  const close = useContext(Close);
  return (
    <ActionButton
      type="button"
      {...props}
      data-lg-edit-item=""
      onMouseDown={(event) => event.preventDefault()}
      onPointerDown={onPointerDown}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        onSelect?.();
        close?.();
      }}
    />
  );
}
