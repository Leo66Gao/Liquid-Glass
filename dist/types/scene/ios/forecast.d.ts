import { type Spring } from "../../core/spring";
import { type GlidePlan, type GlideStyle } from "./glide";
/**
 * The frames `machine` will show if nothing else happens to it, 1/120 s apart, the last one at
 * rest. The machine itself ends as it began: this runs it ahead and puts it back.
 */
export declare function forecast<F extends {
    readonly moving: boolean;
}>(machine: {
    save(): () => void;
}, advance: (dt: number, elapsed: number) => F): F[];
/** `forecast` for motion that is nothing but springs; `read` turns them into a frame's values. */
export declare const forecastSprings: <T>(springs: readonly Spring[], read: () => T) => {
    value: T;
    moving: boolean;
}[];
/** The rest of a motion, as the frames it will show and as plans for the elements it moves. */
export interface Ahead<F> {
    /** Names the motion's course (see `GlidePlan`). */
    readonly key: string | number;
    /** Worked out at most once, and only if something needs them. */
    frames(): readonly F[];
    /** Turns each frame into one element's style, for `GlassScene.glide` to play. */
    plan(style: (frame: F) => GlideStyle): GlidePlan;
}
export declare function lookAhead<F>(key: string | number, frames: () => readonly F[]): Ahead<F>;
