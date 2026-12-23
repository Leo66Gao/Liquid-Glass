import type { Rect, Shape } from "../protocol";
export interface ThumbFrame {
    /** 0..1: how far the thumb has lifted into its lens. */
    readonly progress: number;
    /** Stretch along the path, as a fraction of the lifted length. */
    readonly stretch: number;
    /** Visual shift from the fill along the screen axis, in px. */
    readonly lensOffset?: number;
    /** Size follows a separate spring and may overshoot. */
    readonly expansion?: number;
    readonly crossScale?: number;
    /** 0..1: how far the glass has formed, where that runs ahead of the knob's fade. */
    readonly clarity?: number;
    readonly moving: boolean;
}
export interface ThumbMachine {
    /** `mouse` takes AppKit's timing instead of the touch springs. */
    press(now: number, mouse?: boolean): void;
    release(now: number): void;
    /** `position` is where the thumb is along its path (px), for its speed. */
    advance(dt: number, now: number, position: number, size?: {
        width: number;
        height: number;
    }): ThumbFrame;
    readonly pressed: boolean;
    /** Remember the motion as it is; the returned function puts it back (see `forecast`). */
    save(): () => void;
}
export declare function createThumbMachine(options?: {
    reducedMotion?: () => boolean;
    kind?: ThumbKind;
}): ThumbMachine;
/** Which control a thumb belongs to: their lenses grow differently. */
export type ThumbKind = "switch" | "slider";
/** The lens around a thumb of `size`, in the thumb's px. */
export declare function thumbLensRect(size: {
    width: number;
    height: number;
}, frame: ThumbFrame, vertical?: boolean, kind?: ThumbKind): Rect;
/** The thumb's lens as a shape, or nothing while the thumb rests. */
export declare function thumbShapes(size: {
    width: number;
    height: number;
}, frame: ThumbFrame, vertical?: boolean, kind?: ThumbKind): Shape[];
