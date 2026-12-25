/**
 * A finger that goes down on a horizontal control may want to drag it or to scroll the page. As on
 * an iPhone, a quick, clearly vertical swipe scrolls. Anything else is the control's, also when it
 * starts a little up or down.
 */
export declare function touchIntent(dx: number, dy: number, ms: number): "scroll" | "drag" | null;
/** Whether the page can scroll under a control's finger: a bar fixed to the window doesn't take part. */
export declare function scrollsWithPage(element: Element): boolean;
/** Leave vertical swipes on `element` to the page. Returns how to stop. */
export declare function shareTouches(element: HTMLElement): () => void;
