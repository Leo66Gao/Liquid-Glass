import type { Radii, Rect, Shape } from "../protocol";
export interface PressOptions {
    /** Scale at full press. Default: from the button's dimensions. */
    readonly scale?: number;
    /** Limit the pull on actions sharing a larger surface. */
    readonly pullLimit?: number;
    readonly reducedMotion?: () => boolean;
}
export interface PressFrame {
    readonly body: Rect;
    readonly scale: number;
    /** Corner scale including the pull. Defaults to the uniform press scale. */
    readonly radiusScale?: number;
    readonly light: number;
    /** Light around the pointer or the finger of a press, in the button's px. */
    readonly glow?: {
        readonly x: number;
        readonly y: number;
        readonly strength: number;
    };
    readonly moving: boolean;
}
export interface PressMachine {
    /** The button's own size, in its px. */
    size(width: number, height: number): void;
    /** `desktop`: a mouse press. `shade`: its face also darkens (light) or brightens (dark). */
    press(point?: {
        x: number;
        y: number;
    }, desktop?: boolean, shade?: boolean): void;
    /** Where the finger is now, in the button's px. */
    move(point: {
        x: number;
        y: number;
    }): void;
    release(): void;
    advance(dt: number): PressFrame;
    readonly pressed: boolean;
    /** Changes whenever input changes where the motion is heading. */
    readonly revision: number;
    /** Remember the motion as it is; the returned function puts it back (see `forecast`). */
    save(): () => void;
}
export declare function pressScale(width: number, height?: number): number;
export declare function createPressMachine(options?: PressOptions): PressMachine;
/** Scale the resting corners with the stretched body, keeping adjacent corners within each edge. */
export declare const pressShapes: (frame: PressFrame, radii: Radii) => Shape[];
