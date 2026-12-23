import { type ThumbFrame } from "./thumb";
export { snapValue, valueAt, valueFraction } from "./range";
export type { SliderRange } from "./range";
export interface SliderFrame extends ThumbFrame {
    /** Visual position along the rail, in px, before pulling past an end. */
    readonly position: number;
    readonly pull: number;
    readonly lensOffset: number;
}
export interface SliderMachine {
    press(now: number, rtl?: boolean, direct?: boolean, weight?: number, seek?: boolean, mouse?: boolean): void;
    release(now: number, settle?: boolean): void;
    /** Both the snapped position and the optional excess beyond an end are in px. */
    advance(dt: number, now: number, position: number, excess?: number, size?: {
        width: number;
        height: number;
    }, rail?: number): SliderFrame;
    /** Normalized release target, or null when the gesture did not project. */
    project(velocity: number, rail: number, track: number): number | null;
    readonly pressed: boolean;
    /** Changes with every press and release. The target is the caller's to compare. */
    readonly revision: number;
    /** Remember the motion as it is; the returned function puts it back (see `forecast`). */
    save(): () => void;
}
export declare function createSliderMachine(options?: {
    reducedMotion?: () => boolean;
}): SliderMachine;
