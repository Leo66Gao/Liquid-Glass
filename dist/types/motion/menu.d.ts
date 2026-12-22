import type { Rect } from "../protocol";
import { type Spring } from "../core/spring";
export interface Morph {
    readonly open: Spring;
    readonly kick: Spring;
    readonly groupKick: Spring;
    readonly scale: Spring;
    readonly round: Spring;
    readonly label: Spring;
    readonly trigger: Spring;
    readonly union: Spring;
    elapsed: number;
}
export declare function createMorph(): Morph;
export declare function retarget(m: Morph, opening: boolean, instant: boolean): void;
/** Remember the motion as it is; the returned function puts it back (see `forecast`). */
export declare function saveMorph(m: Morph): () => void;
export declare function stepMorph(m: Morph, dt: number): boolean;
export declare function morphFrame(m: Morph, at: {
    panel: Rect;
    button: Rect;
    pressed?: Rect;
    seedless: boolean;
    popover?: boolean;
    /** Leave the content where it is laid out and only fade it in. A popover's always is. */
    still?: boolean;
    side: "top" | "bottom" | "left" | "right";
    radius: number;
}): {
    panel: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    corner: number;
    button: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    buttonScale: number;
    buttonScaleY: number;
    tx: number;
    ty: number;
    merge: number;
    grown: number;
    iconAlpha: number;
    contentAlpha: number;
    contentScale: number;
    blur: number;
    shift: {
        x: number;
        y: number;
    };
    anchorRest: string;
};
/**
 * CSS filter for content fading in as a menu or dialog opens. The radius snaps to whole
 * pixels so the blurred layer is rasterized again on a few frames of the fade, not on
 * every frame, where it stalls the compositor and the glass worker sharing the GPU.
 * Content too faint to see skips the filter.
 */
export declare function contentBlur(radius: number, alpha: number): string;
/** Writes a filter only when it changes, so a held radius never invalidates the layer. */
export declare function setFilter(element: HTMLElement, filter: string): void;
