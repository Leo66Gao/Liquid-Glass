/**
 * What AppKit does under a mouse, filmed from NSSlider and NSSwitch on macOS 27.3: a fixed ease
 * that starts at once, with no overshoot and no least time in the air. Durations in ms.
 */
export type LiftCurve = "slider" | "switch";
export declare function createLensLift(small: boolean): {
    press(now: number, curve?: LiftCurve): void;
    release(now: number, dragged?: boolean): void;
    reset(raised: boolean): void;
    advance: (now: number) => void;
    save(): () => void;
    readonly raised: boolean;
    readonly expansion: number;
    readonly progress: number;
    /** How far the glass itself has formed: under a mouse it is there well before the knob clears. */
    readonly clarity: number | undefined;
    readonly moving: boolean;
};
