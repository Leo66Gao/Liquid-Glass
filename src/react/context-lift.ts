import type { Rect } from "../protocol";
import { prefersReducedMotion } from "./hooks";

/**
 * An iPhone's context menu lifts what was held off the page: it grows, stays this far from the
 * screen's edges, the page darkens and the menu opens this far below it. (Measured on iOS 27.3.)
 */
const GROW = 1.15;
const EDGE = 16;
const GAP = 16.3;
const DIM = 0.2;
const EASE = "cubic-bezier(.2,.9,.25,1)";
const MS = 380;

export interface Lift {
  /** Where the lifted copy goes, and the menu under it, in the frame's px. */
  readonly item: Rect;
  readonly menu: { readonly left: number; readonly top: number };
}

/** Where a held `region` and its menu go, or null when the two don't fit the screen together. */
export function liftPlace(
  region: Rect,
  menu: { readonly width: number; readonly height: number },
  view: { readonly width: number; readonly height: number },
  rtl = false,
): Lift | null {
  if (!(region.width > 0 && region.height > 0)) return null;
  const scale = Math.min(GROW, (view.width - 2 * EDGE) / region.width);
  const width = region.width * scale;
  const height = region.height * scale;
  const total = height + GAP + menu.height;
  if (scale < 0.8 || total > view.height - 2 * EDGE) return null;
  const x = Math.min(
    Math.max(region.x + (region.width - width) / 2, EDGE),
    view.width - EDGE - width,
  );
  const y = Math.min(
    Math.max(region.y + (region.height - height) / 2, EDGE),
    view.height - EDGE - total,
  );
  const room = view.width - EDGE - menu.width;
  const left = rtl || x > room ? x + width - menu.width : x;
  return {
    item: { x, y, width, height },
    menu: { left: Math.min(Math.max(left, EDGE), Math.max(EDGE, room)), top: y + height + GAP },
  };
}

/** What the copy would no longer inherit where it is drawn. */
const INHERITED = [
  "color", "font", "letter-spacing", "line-height", "text-align", "direction", "white-space",
  "word-spacing", "text-transform", "list-style", "color-scheme",
];

/** Lift a copy of `region` over a darkened page, just below `panel`. Returns how to put it back. */
export function liftRegion(
  region: HTMLElement,
  panel: HTMLElement,
  from: Rect,
  to: Rect,
): { drop(): void; remove(): void } {
  const doc = region.ownerDocument;
  const still = prefersReducedMotion();
  const zIndex = getComputedStyle(panel).zIndex;
  const dim = doc.createElement("div");
  dim.setAttribute("data-lg-lift-dim", "");
  Object.assign(dim.style, {
    position: "fixed", inset: "0", zIndex, background: "#000", opacity: "0", pointerEvents: "none",
  });
  const copy = region.cloneNode(true) as HTMLElement;
  const style = getComputedStyle(region);
  for (const node of [copy, ...copy.querySelectorAll("[id]")]) node.removeAttribute("id");
  for (const name of ["data-lg-context-trigger", "data-lg-menu-open", "aria-controls", "tabindex"])
    copy.removeAttribute(name);
  copy.setAttribute("aria-hidden", "true");
  copy.setAttribute("data-lg-lift", "");
  copy.inert = true;
  for (const name of INHERITED) copy.style.setProperty(name, style.getPropertyValue(name));
  Object.assign(copy.style, {
    position: "fixed", inset: "auto", margin: "0", boxSizing: "border-box", zIndex,
    left: `${from.x}px`, top: `${from.y}px`, width: `${from.width}px`, height: `${from.height}px`,
    transformOrigin: "0 0", pointerEvents: "none", transition: "none",
  });
  panel.before(dim, copy);
  region.setAttribute("data-lg-raised", "");
  const away = `translate(${to.x - from.x}px,${to.y - from.y}px) scale(${to.width / from.width},${to.height / from.height})`;
  const run = (node: HTMLElement, frames: Keyframe[]) =>
    node.animate?.(frames, { duration: still ? 0 : MS, easing: EASE, fill: "forwards" });
  let dimming = run(dim, [{ opacity: 0 }, { opacity: DIM }]);
  let moving = run(copy, [{ transform: "none" }, { transform: away }]);
  return {
    drop() {
      const at = [getComputedStyle(dim).opacity, getComputedStyle(copy).transform] as const;
      dimming?.cancel();
      moving?.cancel();
      dimming = run(dim, [{ opacity: at[0] }, { opacity: 0 }]);
      moving = run(copy, [{ transform: at[1] }, { transform: "none" }]);
    },
    remove() {
      dim.remove();
      copy.remove();
      region.removeAttribute("data-lg-raised");
    },
  };
}
