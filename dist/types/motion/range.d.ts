/**
 * Slider value math. Its own module with no imports, so the React entry can place a slider's
 * thumb and fill on first render without loading the motion machines.
 */
export interface SliderRange {
    readonly min: number;
    readonly max: number;
    /** 0 or less for continuous. */
    readonly step: number;
}
/** A value kept in range and on a step (steps count from `min`). */
export declare function snapValue(value: number, { min, max, step }: SliderRange): number;
/**
 * Where a slider ends: at the last whole step, as Apple's does. From 0 to 10 in steps of 3 that is 9,
 * and the thumb reaches the very end of the track there. (SwiftUI's Slider, iOS 27.3.)
 */
export declare function lastStop({ min, max, step }: SliderRange): number;
/** The step of a slider that names none: 1, or none in a range too short for that, such as 0 to 1. */
export declare const defaultStep: (min: number, max: number) => number;
/** 0..1 along the track for a value. */
export declare const valueFraction: (value: number, { min, max }: SliderRange) => number;
/** The value at `along` px of a track `length` px long (from its start edge). */
export declare const valueAt: (along: number, length: number, range: SliderRange) => number;
