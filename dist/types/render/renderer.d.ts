import type { Picture, BackdropReading, PreparedMotion, DisplayListPatch, FrameMessage, FrameUpdate, SurfaceFrame } from "../protocol";
import { Atlas } from "./atlas";
import { DisplayList } from "./display-list";
import { type GL } from "./gl";
export interface Timings {
    redrawn?: number[];
    underlay: number;
    frost: number;
    glass: number;
    copy: number;
    surfaces: number;
    /** Of `surfaces`, how many were redrawn only in part, and the device px redrawn in all. */
    partial: number;
    pixels: number;
    /** Ms until what was left for later is due (`UNDER_GLASS_MS`, `SETTLE_MS`), 0 if nothing was. */
    held: number;
}
export declare class Renderer {
    private canvas;
    private gl;
    private readonly desynchronized;
    /** A phone or tablet: its GPU pays for every pixel stored and every placeholder shown. */
    private readonly mobile;
    readonly list: DisplayList;
    readonly atlas: Atlas;
    private gpu;
    /** Programs still linking before the first frame can be drawn (see `start`). */
    private starting;
    private readonly slots;
    /**
     * Each attached surface's material and shapes as last posted: frames leave them out while they
     * stay the same (see `SurfaceUpdate`). Kept through a lost context.
     */
    private readonly kept;
    /** Each attached surface's `Facts`, made again only for a new material or shapes object. */
    private readonly facts;
    private page;
    private layers;
    private sceneWidth;
    private sceneHeight;
    private scrollVersion;
    private scrolledAt;
    private lastOffsets;
    private frameIndex;
    /** The GL canvas size each of the last frames needed, a ring of SHRINK_AFTER_FRAMES. */
    private readonly recentWidths;
    private readonly recentHeights;
    private recentCount;
    private recentNext;
    /** When a frame last drew anything. */
    private drewAt;
    private readonly maxTexture;
    private readonly maxCanvas;
    /** Scratch reused by every frame (one frame renders at a time). */
    private readonly planned;
    private readonly regions;
    private readonly spots;
    private readonly frostNeed;
    private readonly frosts;
    /** What the last frame drew and `present` has yet to show. */
    private readonly pictures;
    private readonly jobs;
    private readonly sortedJobs;
    private readonly textureOrder;
    private readonly ownerById;
    private ownerBuf;
    /** A frame's work whose end on the GPU is awaited, and what earlier ones told. */
    private sent;
    private lateness;
    private easedUntil;
    constructor(canvas: OffscreenCanvas, gl: GL, desynchronized: boolean, 
    /** A phone or tablet: its GPU pays for every pixel stored and every placeholder shown. */
    mobile?: boolean);
    /**
     * Whether the renderer can draw, taking in its startup programs once they have linked. Where
     * links can be watched (`KHR_parallel_shader_compile`) this never waits: the worker asks again
     * later and meanwhile handles what the page sends (canvases, display lists, bitmap uploads).
     * The backdrop meter isn't waited for: the first frames' readings are taken once it links.
     * Throws if a program failed to compile.
     */
    start(): boolean;
    /**
     * Link the next glass variant this scene may draw (see `warmOrder`) ahead of its first use, and
     * take in those that finished. Returns whether there is more to do: call again later. Where links
     * can't be watched each call links one variant, holding the worker until it is done. Without
     * `quiet` (something is moving) finished links are left for later.
     */
    warm(motion: Iterable<PreparedMotion>, quiet?: boolean): boolean;
    /** Whether `start` has yet to take in its programs (false once started, or lost meanwhile). */
    get startPending(): boolean;
    /** Whether background links can be watched (see `warm`), so warming never holds the worker. */
    get linksInBackground(): boolean;
    attach(id: number, canvas?: OffscreenCanvas): void;
    /** Called when a placeholder lost its picture: the last frame has to be drawn again. */
    onWiped: (() => void) | null;
    /**
     * Give a placeholder of `area` device px its context, if it has none yet.
     *
     * Most are drawn into the shared GL canvas and copied out by region. Alternatives measured
     * earlier: bitmaprenderer placeholders fed by a GL canvas resized to each surface cost about
     * 1 ms per resize in Chromium and a readback per surface in Gecko; cropping one snapshot with
     * createImageBitmap is slower everywhere; drawing the GL canvas itself into each placeholder
     * resolves it once per surface. On iOS large ones are worth the resize (see `DIRECT_AREA`).
     */
    private open;
    /**
     * Give glass that a scroll is about to bring in an empty placeholder of its size. The page drops
     * a surface's CSS look once that is there, which takes a few frames: too late on screen.
     */
    private ready;
    detach(id: number): void;
    /**
     * The frame `update` describes, with every surface's material and shapes filled in from the
     * last ones posted for it. Fills `update` in place: it is the caller's own copy.
     */
    complete(update: FrameUpdate): FrameMessage;
    display(patch: DisplayListPatch): void;
    /**
     * Pack the atlas again if it is mostly holes. That uploads every bitmap, for which glass on a
     * phone stood still for over 100 ms, so only at rest. Returns whether to ask again later.
     */
    tidy(): boolean;
    /** The context is gone: forget every GPU object (they are invalid) until it is restored. */
    lose(): void;
    /**
     * Recreate GPU state and upload everything again from what the worker kept. `canvas` is a new one
     * where the browser never gave the old one its context back.
     */
    restore(gl: GL, canvas?: OffscreenCanvas): void;
    /** Whether backdrop readings are on their way back from the GPU (see `readings`). */
    get measuring(): boolean;
    /** Milliseconds until the worker should next poll `readings()`, or -1 when idle. */
    nextReadingPollMs(pollMs: number): number;
    /** Backdrop readings whose readback has completed since the last call. Never waits. */
    readings(): BackdropReading[];
    get lost(): boolean;
    /**
     * Draw a frame and show it, or with `hold` leave showing it to `present`, so that drawing can
     * start at once and still reach the screen on time.
     */
    render(frame: FrameMessage, hold?: boolean): Timings;
    /** Take a surface's own items into `hash`: which they are, and where scrolling has them. */
    private hashItems;
    /** Show what the last frame drew, all of it at once. Returns ms spent. */
    present(): number;
    /** Whether the browser took a placeholder's picture and hasn't given its context back yet. */
    get wiped(): boolean;
    /** The glass drawn anew since the last call, for copies the GPU has no part in (see `copy` in worker.ts). */
    changed(): {
        surface: number;
        canvas: OffscreenCanvas;
    }[];
    /** Pictures for the page that changed since the last call. */
    outgoing(): Picture[];
    /** Never show what the last frame drew. */
    private discard;
    private draw;
    /** Learn whether the GPU keeps up, from how long it takes over a frame's work. */
    private watchGpu;
    /** The device px per CSS px to draw a placeholder at (see `EASED_DPR`). */
    private dprFor;
    /** Have the last frame drawn again when stretched placeholders are due (see `SETTLE_MS`). */
    private settleLater;
    /**
     * Drop every scene-specific surface, backdrop, display list and bitmap while keeping the WebGL2
     * context, compiled shaders and straight-alpha probe warm so the next scene starts instantly.
     */
    reset(): void;
    dispose(): void;
    private resizeScene;
    /** `surface`'s facts, made again for what is a new object since its last frame. */
    private factsFor;
    /** The order `texture` was first drawn from this frame. */
    private textureKey;
    /** Per owner slot: where its surface is now and how far its base scroller has moved. */
    private ownerTable;
    /**
     * The device px of a dirty placeholder whose pixels differ from what it shows (see `Shown`),
     * and remember what it will show. Everything when its size, shadow or labels changed. Else:
     * the shapes, if the backdrop or the material's tone changed (inside the shapes; outside them,
     * shadows, rings and outlines depend only on the shapes and the shadow), and around each shape
     * that changed, before and after, as far as its change reaches.
     */
    private changedRegion;
    /**
     * How far around what is needed to paint `layer`, so that glass can move a little without more
     * painting. Nothing while it changes frame after frame (the page scrolls): it is never reused.
     */
    private marginOf;
    /** Paint the page into `level`'s layer where `need` asks. */
    private ensurePage;
    private ensureLayer;
    /** A surface's own items in its canvas space, for glass that draws its labels. */
    private labelsFor;
    /**
     * Draw the collected surfaces into the GL canvas, then measure what is behind them. The canvas
     * is cleared whole and once: it holds nothing worth keeping (its last frame was handed over),
     * and a whole clear starts the pass without loading the canvas first.
     */
    private drawJobs;
    /**
     * Draw the job's `region` (device px of the placeholder) of a surface's glass into the GL
     * canvas, with the placeholder's origin at the job's (x, y) there (outside the canvas when
     * only a part is drawn), or stretched over all of it (see `handOver`).
     */
    private drawPlaceholder;
    /**
     * Take what is in the GL canvas now, for `copies`. Returns ms spent. One snapshot serves every
     * placeholder: drawing the canvas itself into each would make the browser resolve its whole
     * drawing buffer once per surface.
     */
    private take;
    /** Copy a drawn region into its placeholder. */
    private copy;
    private resize;
    /**
     * Make the GL canvas large enough for each surface of this frame that is handed over, and, while
     * things are `moving`, for what it already had room for: not all of it is drawn every frame.
     */
    private fit;
    /**
     * Make the GL canvas smaller for the rest of a frame's handovers where that is worth a resize:
     * a panel that opens with several controls in it needs a buffer for each at once.
     */
    private tighten;
    /**
     * Draw one surface over the whole GL canvas and take that. Returns ms spent.
     *
     * CSS scales whatever a placeholder shows to the placeholder's box, so its picture may be of
     * any size as long as it has at least the pixels the box has on screen. That matters when a
     * button moves along with a panel: a canvas resized to one and then the other costs WebKit new
     * buffers and a copy of what the old ones held, 15 to 25 ms a frame, while shading some more
     * pixels costs the GPU half a millisecond.
     */
    private handOver;
    /**
     * Where each dirty surface is drawn in the GL canvas, sized for this frame. The whole canvas is
     * snapshot every frame (transferToImageBitmap), which costs in proportion to its area in some
     * engines (Gecko reads it back), so it is kept close to what the dirty surfaces need: it grows
     * at once, and shrinks after a run of smaller frames. Resizing
     * reallocates the drawing buffer, so it is not done every frame. Empty when they don't fit
     * even the largest canvas: the caller then packs as it goes and copies when full. With
     * `besideDirect`, a surface is handed over this frame too: the canvas has room for it (see
     * `fit`), and never shrinks below that.
     */
    private place;
    private sweep;
}
/**
 * A 64-bit hash in two 32-bit lanes (`lo`, `hi`), fed value by value without allocating. Every
 * value is two words, and null, undefined and non-finite numbers are words no finite number has,
 * so different inputs feed different words. `json` treats numbers as JSON.stringify does (-0 is
 * 0, non-finite is null), `exact` as String does (-0 is 0, NaN, Infinity and -Infinity apart).
 */
export declare class Hash {
    lo: number;
    hi: number;
    begin(): void;
    finish(): void;
    json(value: number): void;
    exact(value: number): void;
    /** A JSON value that may be missing: undefined, null, or a number. */
    optional(value: number | null | undefined): void;
    flag(value: boolean | undefined): void;
    text(value: string): void;
    /** A JSON array of numbers (null or missing elements are null, as in JSON). */
    numbers(values: readonly number[] | null | undefined): void;
    /** Another hash, as one value. */
    pair(lo: number, hi: number): void;
    present(): void;
    private number;
    private token;
    private word;
}
/** Every field of a surface, equal where JSON.stringify of it is equal. */
export declare function hashSurface(h: Hash, surface: SurfaceFrame): void;
