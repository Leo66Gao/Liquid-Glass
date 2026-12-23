/**
 * Touch follows the grab. A pointer moves the lens between stops.
 * Only release commits a choice. A tap carries the lifted lens to the other side.
 */
import type { ThumbFrame } from "./thumb";
export interface SwitchLayout {
    /** The switch's width, px. */
    readonly width: number;
    /** How far the thumb travels from off to on, px. */
    readonly travel: number;
    readonly rtl: boolean;
    readonly thumbSize?: {
        width: number;
        height: number;
    };
}
export interface SwitchFrame extends ThumbFrame {
    /** 0 off, 1 on, with a little elastic travel past each end. */
    readonly position: number;
    /** The thumb's offset from its off place, px (negative in right-to-left). */
    readonly offset: number;
    /** The side to show as chosen: where a drag would land, else the checked state. */
    readonly on: boolean;
    readonly well: number;
}
export interface SwitchMachine {
    layout(layout: SwitchLayout): void;
    /** The checked state from outside. Animated unless `animate` is false. */
    setChecked(checked: boolean, animate?: boolean): void;
    /** A press at `x` (px from the switch's left edge). */
    press(x: number, now: number, touch?: boolean): void;
    drag(x: number): void;
    /**
     * The press ended. With `commit`, returns the state the switch lands on: a drag lands on the
     * side it was taken toward, a tap toggles. Without, it returns to the current state and returns null.
     */
    release(commit: boolean, now: number, inside?: boolean): boolean | null;
    advance(dt: number, now: number): SwitchFrame;
    readonly pressed: boolean;
    /** Changes whenever input changes where the motion is heading. */
    readonly revision: number;
    /** Remember the motion as it is; the returned function puts it back (see `forecast`). */
    save(): () => void;
}
export declare function createSwitchMachine(checked: boolean, options?: {
    reducedMotion?: () => boolean;
}): SwitchMachine;
