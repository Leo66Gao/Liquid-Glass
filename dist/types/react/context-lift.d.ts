import type { Rect } from "../protocol";
export interface Lift {
    /** Where the lifted copy goes, and the menu under it, in the frame's px. */
    readonly item: Rect;
    readonly menu: {
        readonly left: number;
        readonly top: number;
    };
}
/** Where a held `region` and its menu go, or null when the two don't fit the screen together. */
export declare function liftPlace(region: Rect, menu: {
    readonly width: number;
    readonly height: number;
}, view: {
    readonly width: number;
    readonly height: number;
}, rtl?: boolean): Lift | null;
/** Lift a copy of `region` over a darkened page, just below `panel`. Returns how to put it back. */
export declare function liftRegion(region: HTMLElement, panel: HTMLElement, from: Rect, to: Rect): {
    drop(): void;
    remove(): void;
};
