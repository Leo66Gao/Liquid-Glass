/**
 * A finger that goes down on a horizontal control may want to drag it or to scroll the page. As on
 * an iPhone, a quick, clearly vertical swipe scrolls. Anything else is the control's, also when it
 * starts a little up or down.
 */

/** How far a finger goes before its direction counts, px. */
const SLOP = 4;
/** Times further down or up than sideways. */
const STEEP = 1.6;
/** A finger that rested this long has taken hold of the control, ms. */
const HOLD_MS = 250;

export function touchIntent(dx: number, dy: number, ms: number): "scroll" | "drag" | null {
  if (ms > HOLD_MS) return "drag";
  if (Math.hypot(dx, dy) < SLOP) return null;
  return Math.abs(dy) > Math.abs(dx) * STEEP ? "scroll" : "drag";
}

/** Whether the page can scroll under a control's finger: a bar fixed to the window doesn't take part. */
export function scrollsWithPage(element: Element): boolean {
  for (let at: Element | null = element; at; at = at.parentElement ?? (at.getRootNode() as ShadowRoot).host ?? null) {
    const style = getComputedStyle(at);
    if (style.position === "fixed") return false;
  }
  return true;
}

/** Leave vertical swipes on `element` to the page. Returns how to stop. */
export function shareTouches(element: HTMLElement): () => void {
  if (!scrollsWithPage(element)) return () => {};
  let start: { id: number; x: number; y: number; at: number } | null = null;
  let intent: "scroll" | "drag" | null = null;
  let pointer: number | null = null;
  const abort = new AbortController();
  const { signal } = abort;
  element.setAttribute("data-lg-pans", "");
  element.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" && event.isPrimary) pointer = event.pointerId;
  }, { capture: true, signal });
  element.addEventListener("touchstart", (event) => {
    const touch = event.touches.length === 1 ? event.touches[0] : undefined;
    intent = touch ? null : "drag";
    start = touch ? { id: touch.identifier, x: touch.clientX, y: touch.clientY, at: event.timeStamp } : null;
  }, { passive: true, signal });
  // Not passive: a drag must keep the browser from scrolling. It covers only the control's own box.
  element.addEventListener("touchmove", (event) => {
    if (!intent && start) {
      const { id, x, y, at } = start;
      const touch = Array.from(event.touches).find(({ identifier }) => identifier === id);
      if (touch) intent = touchIntent(touch.clientX - x, touch.clientY - y, event.timeStamp - at);
      if (intent === "scroll" && pointer !== null)
        element.dispatchEvent(new PointerEvent("pointercancel", { pointerId: pointer, pointerType: "touch", bubbles: true }));
    }
    if (intent === "drag" && event.cancelable) event.preventDefault();
  }, { passive: false, signal });
  return () => {
    abort.abort();
    element.removeAttribute("data-lg-pans");
  };
}
