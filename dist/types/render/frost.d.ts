import { type GL, type PendingProgram, type Target } from "./gl";
import { type Box, type Region } from "./rect";
/**
 * The cell size, CSS px, for a frost of `sigma`. A frost too wide for the Gaussian's taps at the
 * largest cell takes larger cells, so the taps still span 2.5
 * sigma to either side.
 */
export declare function frostCell(sigma: number): number;
export declare function frostTaps(sigma: number): number;
/**
 * Extra CSS px the backdrop must be painted past a glass read so every cell of the read can
 * blur inside `safeCells` without touching unpainted pixels, even at fractional positions.
 */
export declare function frostReach(sigma: number): number;
export interface FrostSource {
    readonly target: Target;
    /** Changes whenever the backdrop's content changes. */
    readonly signature: string;
    /** Where the backdrop is valid, CSS px. */
    readonly valid: Region;
}
export interface Frost {
    readonly texture: WebGLTexture;
    /** Multiply a screen CSS position by this to get the frost texture's uv. */
    readonly uvScale: readonly [number, number];
    readonly gamma: number;
}
export declare class FrostCache {
    private readonly gl;
    private readonly down;
    private readonly blur;
    private readonly uDown;
    private readonly uBlur;
    private readonly entries;
    private readonly scratch;
    private frame;
    static begin(gl: GL): {
        down: PendingProgram;
        blur: PendingProgram;
    };
    constructor(gl: GL, pending?: {
        down: PendingProgram;
        blur: PendingProgram;
    });
    beginFrame(): void;
    /**
     * Frost of `source` at `sigma` CSS px, valid at least over every box of `need` (screen CSS
     * px). `key` names the source texture; entries are per source, sigma and gamma.
     */
    ensure(key: string, source: FrostSource, sigma: number, gamma: number, need: Region, viewport: {
        width: number;
        height: number;
    }): Frost;
    /** Drop entries no frame has used for a while (their glass went away). */
    sweep(): void;
    /** Release cached frost targets while keeping compiled shaders for a pooled worker. */
    reset(): void;
    dispose(): void;
    /**
     * Blur what `need` and the margin around it ask that the entry doesn't hold yet: only the
     * strips glass moved into, not the whole box again.
     */
    private fill;
    /** Blur the cells of `cells` (already inside the entry) into `entry.blurred`. */
    private compute;
    private scratchFor;
    private free;
}
/**
 * The blur's weights for taps 1..MAX_TAPS: exp(-0.5 tap² / sigma²), each step rounded to float
 * as the shader computed them per pixel before.
 */
export declare function gaussianWeights(sigma: number): Float32Array;
/** The parts of `box` no box of `region` holds, as disjoint boxes. */
export declare function uncovered(region: readonly Box[], box: Box): Box[];
