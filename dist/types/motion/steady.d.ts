/**
 * Keeps a dragged thumb moving on every frame. Glass draws up to 120 times a second, but a mouse
 * often reports its place only 60 times: followed as it comes, the thumb steps, stands, steps and
 * stands. This spreads each step evenly until the next is due. Samples as frequent as the frames
 * pass straight through, without any delay.
 */
export declare function createSteady(): {
    /** Still on its way to the last sample. */
    readonly moving: boolean;
    /** Start over: the next sample is taken as it is. */
    reset(): void;
    /** Where to draw the thumb, `dt` seconds on, with the newest sample at `next`. */
    advance(next: number, dt: number): number;
};
