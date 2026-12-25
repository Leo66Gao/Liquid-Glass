/**
 * A small version of every picture on the page, made before it scrolls into view. Decoding a picture
 * takes longer than a fast scroll takes to reach it, and glass over it would show nothing behind,
 * or what was there before. Behind glass, which blurs, the small one looks nearly the same until the
 * whole one is ready.
 */
import type { BitmapStore } from "./bitmaps";
import type { Resource } from "./types";
/** How far an element is from the window, CSS px (0: on screen). */
export declare function distanceTo(element: Element): number;
export declare class Previews {
    private readonly store;
    private readonly root;
    private readonly made;
    private readonly tried;
    private timer;
    private working;
    /** Times it looked for pictures still loading since the page last changed. */
    private looks;
    private stopped;
    constructor(store: BitmapStore, root: Element);
    get(src: string): Resource | undefined;
    /** Make one from a picture that was just decoded. */
    from(src: string, bitmap: ImageBitmap): Promise<void>;
    private keep;
    /** Make the missing ones, the nearest first, one at a time, once nothing else is decoding. */
    soon(): void;
    private later;
    private work;
    private wants;
    stop(): void;
}
