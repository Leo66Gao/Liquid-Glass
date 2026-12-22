import type { Rect } from "../protocol";
/** What a `position: fixed` element is laid out in: the window, or an ancestor that contains it. */
export interface FixedFrame {
    /** Its corner on screen, and how large one of its px is there. */
    readonly x: number;
    readonly y: number;
    readonly scale: number;
    /** Its size in its own px. */
    readonly width: number;
    readonly height: number;
}
/** The ancestor that `position: fixed` in `node` is relative to. Null: the window. */
export declare function fixedContainer(node: Element): HTMLElement | null;
export declare function frameOf(container: HTMLElement | null): FixedFrame;
/** A box on screen, in the frame's px. */
export declare function intoFrame(frame: FixedFrame, box: {
    left: number;
    top: number;
    width: number;
    height: number;
}): Rect;
