/**
 * Moves DOM content at the display's rate on iOS.
 *
 * WebKit paints a page at 60 Hz there while the glass worker presents at 120, so a style written
 * on every tick shows at half the rate of the glass beside it. The compositor does move an
 * animated transform or opacity on every display frame, but only once it has had the animation
 * for a few frames: one that is replaced on every rendering update never gets that far, and
 * shows what the page painted, late.
 *
 * So motion is handed over whole. What moves here is driven by springs, whose future is known
 * until the next input: the caller passes the frames to come (a `GlidePlan`) with each value it
 * writes, and they become one animation that runs until the motion ends. Only a new plan (the
 * finger moved, the spring got a new target) changes it, by replacing the keyframes of the same
 * animation, with the values of the last few ticks in front so that it carries on from what is
 * on screen.
 *
 * The inline style is always the newest value and the animation only lies over it: once it has
 * ended or been cancelled, the element shows what was last written. Values without a plan are
 * written inline and nothing more, and so is everything where the page itself is painted at the
 * display's rate (rAF less than 11 ms apart), since the inline style gets there as fast.
 */
export declare const glide: {
    /**
     * How long after its tick a value shows, ms: when the glass of that tick does, so that the two
     * move together. Measured on an iPhone 15 Pro (iOS 27) by filming one beside the other; it goes
     * with `loop.afterVsyncMs`, as the glass always makes the same refresh.
     */
    readonly latencyMs: 28;
    /** Values further apart than this had a rest between them, not a slow move, ms. */
    readonly restMs: 12.5;
    readonly tickMs: number;
    /** Rendering updates this close together already paint every display frame, ms. */
    readonly fastFrameMs: 11;
};
/** `Animation.id` of the playback animations, for whoever lists the page's animations. */
export declare const glideAnimationId = "lg-glide";
export interface GlideStyle {
    readonly transform?: string;
    readonly opacity?: string;
    readonly translate?: string;
    readonly scale?: string;
}
/** The rest of a motion as it stands now. */
export interface GlidePlan {
    /** The same for as long as nothing changes the motion's course. */
    readonly key: string | number;
    /** The styles of the ticks to come, `tickMs` apart, the last one at rest. */
    frames(): readonly GlideStyle[];
}
export interface Glide {
    /**
     * Write motion styles as of `at` (the tick's time, ms), with the rest of the motion if it is
     * known. Null ends its playback at once and leaves its inline styles alone.
     */
    set(element: HTMLElement, style: GlideStyle | null, at: number, plan?: GlidePlan): void;
    destroy(): void;
}
interface Sample {
    at: number;
    style: GlideStyle;
}
export declare const writeInline: (element: HTMLElement, style: GlideStyle) => void;
/** Styles written inline and nothing more: everywhere the page paints every display frame. */
export declare const inlineGlide: Glide;
/** The keyframes that play `samples` back, or null when they hold one value throughout. */
export declare function glideKeyframes(samples: readonly Sample[]): Keyframe[] | null;
/** `view` is the window of an iOS page (where `GestureEvent` exists). */
export declare function createGlide(view: Window, settled?: (element: HTMLElement) => void): Glide;
export {};
