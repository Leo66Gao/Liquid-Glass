import type { BackdropReading } from "../protocol";
import { type GL, type PendingProgram } from "./gl";
export declare class BackdropMeter {
    private readonly gl;
    /**
     * Null while the program links: measurements wait meanwhile (see `measure`), so the first frame
     * never waits for the meter where links can be watched.
     */
    private program;
    private u;
    private linking;
    private readonly completion;
    private linkPolledAt;
    private readonly target;
    private readonly idle;
    private readonly pending;
    /** This frame's measurements, drawn at `flush`: texel x measures `ids[x]` over `queued[x]`. */
    private ids;
    private readonly queued;
    private readonly boxes;
    private readonly bytes;
    /** Measurements asked for too soon after the last readback, by surface. */
    private readonly waiting;
    /** Whether this frame's measurements are being gathered for a readback. */
    private gathering;
    private readAt;
    static begin(gl: GL): PendingProgram;
    constructor(gl: GL, pending?: PendingProgram | null);
    /**
     * Whether the program has linked, taking it in once it has; never waits where links can be
     * watched. Where they can't, the first measurement finishes the link.
     */
    private linked;
    /** Whether readbacks are waiting for the GPU. */
    get busy(): boolean;
    /**
     * Milliseconds until the worker should next call `collect()`, or -1 when idle. Avoids polling
     * every 4 ms while waiting out the 120 ms readback gap with no in-flight GPU fence.
     */
    nextPollMs(pollMs: number): number;
    /**
     * Measure surface `id`'s backdrop over `box` (screen CSS px: left, top, right, bottom). The
     * measurement is drawn at `flush`, so `backdrop` must hold what it does now until then.
     */
    measure(id: number, backdrop: WebGLTexture, box: readonly [number, number, number, number], viewport: {
        width: number;
        height: number;
    }): void;
    /** Drop measurements still waiting: the backdrops they would read are going away. */
    forget(): void;
    /** Draw this frame's measurements and start reading them back. */
    flush(): void;
    /** One draw per run of measurements reading the same backdrop: texel x measures box x. */
    private draw;
    /** Readings whose readback has completed, oldest first. Never waits. */
    collect(): BackdropReading[];
    /** Clear queued and in-flight measurements when reusing the GL context for a new scene. */
    reset(): void;
    dispose(): void;
}
