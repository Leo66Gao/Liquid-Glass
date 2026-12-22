/**
 * The frame loop.
 *
 * Everywhere but iOS it is plain requestAnimationFrame: one tick per display frame.
 *
 * On iOS (where `GestureEvent` exists) rAF is held to 60 Hz while the display runs at 120, and
 * the worker's placeholder canvases can present at 120 (`desynchronized`). So the loop runs on
 * MessageChannel + setTimeout instead, phase-locked to an empty rAF loop: rAF timestamps give
 * the display's vsync phase, and ticks are scheduled on a grid of two samples per 120 Hz frame
 * (every 4.17 ms) from 1 ms before it. The first sample of each frame draws and the second only
 * reads input. The worker holds each frame until a set time after vsync, so frames reach the
 * compositor at an even pace whatever they took to draw. Motion is computed for
 * the frame's place on the grid instead of the moment its timer fired, so frames an even 8.33 ms
 * apart on screen also hold positions an even 8.33 ms apart. At most two frames are in flight
 * (posted − presented), so the worker never queues stale frames. The boost that keeps ProMotion at
 * 120 Hz runs as long as the empty rAF loop does.
 *
 * With nothing moving for 400 ms the loop parks: no timers, no rAF. It wakes on any request,
 * and an IntersectionObserver tripwire wakes it as soon as the page scrolls. The boost is held
 * for another second after parking, so a quick follow-up gesture starts at 120 Hz.
 */
import type { Telemetry } from "./telemetry";
import type { Boost } from "./ios/boost";
export declare const loop: {
    readonly displayHz: 120;
    readonly samplesPerFrame: 2;
    /**
     * When frames are drawn, ms after vsync, and how long after that the worker shows them, if they
     * are drawn by then. What counts is that every frame is shown in time for the same refresh: on
     * an iPhone 15 Pro (iOS 27) those shown 0 to 5 ms after vsync all were, and of those shown 6 to
     * 8 ms after it some came a refresh later than the others, which looks like dropped frames. So
     * light frames wait for the middle of that time, and a heavy one has until its end.
     */
    readonly afterVsyncMs: -1;
    readonly showAfterMs: 3;
    /** Timers can fire a little early, and iOS rounds `performance.now()` to 1 ms. */
    readonly slackMs: 1.5;
    /** The boost keeps going this long after the loop parks. */
    readonly holdMs: 1000;
    readonly parkAfterMs: 400;
    readonly framesInFlight: 2;
    /** Keep real time at 30 Hz and across missed frames. Bound long stalls
     * to the 100 ms window used by the substepped motion machines. */
    readonly stepCapFrames: 12;
};
/** 1000 / 120 − (1000 / 120 / 2) / 2 = 6.25 ms. */
export declare const minFrameMs: number;
/**
 * Where the display's frames fall on the page's clock. rAF timestamps are rounded to 1 ms and a
 * busy page takes them late, so the phase is averaged over the last ten or so (as an angle, since
 * it wraps around every frame).
 */
export declare function createFrameClock(): {
    see(vsyncAt: number): void;
    /** The time of the frame that is due at `now`: the same for every sample inside it. */
    frameAt(now: number): number;
    /** The first sample at or after `at`. */
    sampleAfter(at: number): number;
    /** The last sample at or before `at`. */
    sampleBefore(at: number): number;
};
export interface PacerOptions {
    /** Use the phase-locked timer loop and the boost on iOS WebKit. */
    readonly gesture: boolean;
    readonly boost: Boost | null;
    readonly telemetry: Telemetry;
    /** Read inputs for this tick (controllers). Runs every tick, drawn or not. */
    sample(now: number): void;
    /**
     * `draw`: something changed or is moving, so a frame is due. `awake`: keep ticking even
     * without drawing (a finger is down, the page may still be scrolling).
     */
    wants(now: number): {
        draw: boolean;
        awake: boolean;
    };
    /** Frames posted and not yet presented. */
    inFlight(): number;
    /** Draw a frame; `dt` is seconds of motion to advance. Returns whether a frame was posted. */
    draw(now: number, dt: number): boolean;
    /** Advance motion without posting a frame, while the worker is behind. */
    step(now: number, dt: number): void;
    /** The loop is parking. */
    park(): void;
}
export interface Pacer {
    wake(): void;
    /** Draw now, without waiting for the next frame: the first frame of a scene that just started. */
    drawNow(): void;
    /** Keep the boost running regardless of motion (a finger is down). */
    pin(pinned: boolean): void;
    readonly running: boolean;
    destroy(): void;
}
export declare function createPacer(options: PacerOptions): Pacer;
