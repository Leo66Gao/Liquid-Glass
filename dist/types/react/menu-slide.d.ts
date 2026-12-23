import { type PointerEvent, type RefObject } from "react";
type Point = {
    readonly x: number;
    readonly y: number;
};
/**
 * Lights the menu row under a point (viewport px) and returns it; none for null, or when the
 * point is on no row. The open panel provides it.
 */
export type RowAt = (point: Point | null) => HTMLElement | null;
/**
 * Follow the finger that opened a menu and is still down: the row under it lights as it slides,
 * and letting go there chooses it. Letting go in place, or off the menu, leaves the menu open.
 */
export declare function followFinger(document: Document, pointerId: number, from: Point, rows: RefObject<RowAt | null>): void;
/**
 * An iPhone's menu button: a finger resting on it opens the menu, then slides on to a row (see
 * `followFinger`). A quicker tap is left to the button's click. Returns its `onPointerDown`.
 */
export declare function useHoldToOpen(enabled: boolean, rows: RefObject<RowAt | null>, open: () => void): (event: PointerEvent<HTMLElement>) => void;
export {};
