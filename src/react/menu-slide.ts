import { useEffect, useRef, type PointerEvent, type RefObject } from "react";

type Point = { readonly x: number; readonly y: number };

/**
 * Lights the menu row under a point (viewport px) and returns it; none for null, or when the
 * point is on no row. The open panel provides it.
 */
export type RowAt = (point: Point | null) => HTMLElement | null;

/** How long a finger rests on a button before its menu opens under it, ms (filmed on iOS 27.3). */
const HOLD = 150;
/** How far a finger moves before the row under it lights: a held one chooses nothing, px. */
const SLOP = 8;

/**
 * Follow the finger that opened a menu and is still down: the row under it lights as it slides,
 * and letting go there chooses it. Letting go in place, or off the menu, leaves the menu open.
 */
export function followFinger(
  document: Document,
  pointerId: number,
  from: Point,
  rows: RefObject<RowAt | null>,
): void {
  let slid = false;
  const at = (event: globalThis.PointerEvent): Point => ({ x: event.clientX, y: event.clientY });
  const move = (event: globalThis.PointerEvent) => {
    if (event.pointerId !== pointerId) return;
    slid ||= Math.hypot(event.clientX - from.x, event.clientY - from.y) > SLOP;
    if (slid) rows.current?.(at(event));
  };
  const end = (event: globalThis.PointerEvent) => {
    if (event.pointerId !== pointerId) return;
    document.removeEventListener("pointermove", move, true);
    document.removeEventListener("pointerup", end, true);
    document.removeEventListener("pointercancel", end, true);
    const row = event.type === "pointerup" && slid ? rows.current?.(at(event)) : null;
    rows.current?.(null);
    row?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true, composed: true, detail: 1 }),
    );
  };
  // The page stays put under the finger, and the browser sends no click of its own on release.
  const hold = (event: TouchEvent) => {
    if (event.cancelable) event.preventDefault();
    if (event.type === "touchmove") return;
    document.removeEventListener("touchmove", hold, true);
    document.removeEventListener("touchend", hold, true);
    document.removeEventListener("touchcancel", hold, true);
  };
  document.addEventListener("pointermove", move, true);
  document.addEventListener("pointerup", end, true);
  document.addEventListener("pointercancel", end, true);
  for (const type of ["touchmove", "touchend", "touchcancel"] as const)
    document.addEventListener(type, hold, { capture: true, passive: false });
}

/**
 * An iPhone's menu button: a finger resting on it opens the menu, then slides on to a row (see
 * `followFinger`). A quicker tap is left to the button's click. Returns its `onPointerDown`.
 */
export function useHoldToOpen(
  enabled: boolean,
  rows: RefObject<RowAt | null>,
  open: () => void,
): (event: PointerEvent<HTMLElement>) => void {
  const latest = useRef(open);
  useEffect(() => {
    latest.current = open;
  });
  const cancel = useRef<(() => void) | null>(null);
  useEffect(() => () => cancel.current?.(), []);
  return (event) => {
    if (!enabled || event.pointerType !== "touch" || event.defaultPrevented) return;
    const node = event.currentTarget;
    if (node.matches(":disabled,[aria-disabled=true]")) return;
    cancel.current?.();
    const { pointerId, clientX: x, clientY: y } = event;
    const document = node.ownerDocument;
    const away = (e: globalThis.PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      if (e.type === "pointermove") {
        const box = node.getBoundingClientRect();
        const inside =
          e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
        if (inside) return;
      }
      stop();
    };
    const timer = setTimeout(() => {
      stop();
      latest.current();
      followFinger(document, pointerId, { x, y }, rows);
    }, HOLD);
    const stop = () => {
      clearTimeout(timer);
      cancel.current = null;
      for (const type of ["pointermove", "pointerup", "pointercancel"] as const)
        document.removeEventListener(type, away, true);
    };
    cancel.current = stop;
    for (const type of ["pointermove", "pointerup", "pointercancel"] as const)
      document.addEventListener(type, away, true);
  };
}
