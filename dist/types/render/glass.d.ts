import type { PreparedMotion, Shape, SurfaceFrame } from "../protocol";
import type { Frost } from "./frost";
import { type GL, type PendingProgram } from "./gl";
import { type Box } from "./rect";
export declare const MAX_SHAPES = 8;
/** Shapes in the order the shader wants them: bodies, then lenses and thumbs, then pills. */
export interface ShapeSet {
    readonly shapes: readonly Shape[];
    readonly bodyEnd: number;
    readonly lensEnd: number;
    /** Merge radius of each shape with the shapes before it in its group. */
    readonly merge: readonly number[];
}
export declare function arrangeShapes(surface: SurfaceFrame): ShapeSet;
/**
 * Where a surface reads its backdrop, in its local CSS px: every shape with room for the
 * colour fringes and for a lens that shows a little more than it covers (see `backdropMargin`).
 */
export declare function readBounds(set: ShapeSet, reflections?: boolean): Box;
/**
 * Shader specialization by shape composition. Keeps each variant small so D3D11/FXC compiles
 * 10x faster and executes without dynamic shape loops or dead thumb/bar branches.
 */
export declare const enum GlassVariant {
    Single = 0,
    Pills = 1,
    Slider = 2,
    Switch = 3,
    Bar = 4,
    Multi = 5,
    Extended = 6,
    CompactBar = 7,
    TabDispersion = 8,
    Outline = 9
}
/**
 * The variants to link ahead of use, most wanted first, for a scene whose surfaces can show
 * `motion`. Linking one on first use holds the worker for as long as the link takes (over 200 ms
 * for a cold `Multi` on D3D11), so a scene's controls are linked before anyone touches them.
 * Menus, popovers and dialogs morph from their trigger with several bodies (`Multi`), and settle
 * with a highlight (`Pills`); `Extended` draws every composition the others do.
 */
export declare function warmOrder(motion: Iterable<PreparedMotion>): GlassVariant[];
/** Pick the smallest specialized shader variant that renders `set` identically to the full pass. */
export declare function variantOf(set: ShapeSet): GlassVariant;
/** Whether drawing `set` needs more than body shapes: it has lenses, thumbs or pills. */
export declare function isExtended(set: ShapeSet): boolean;
export interface GlassDraw {
    readonly surface: SurfaceFrame;
    readonly set: ShapeSet;
    /** Output framebuffer (null: the canvas) and its size in device px. */
    readonly framebuffer: WebGLFramebuffer | null;
    readonly targetWidth: number;
    readonly targetHeight: number;
    /** Device-px region of the target to draw, top row first for framebuffers, GL order for the canvas. */
    readonly scissor: Box;
    /** local = gl_FragCoord.xy * xy + zw */
    readonly fragToLocal: readonly [number, number, number, number];
    readonly pixel: number;
    readonly backdrop: WebGLTexture;
    readonly viewport: {
        readonly width: number;
        readonly height: number;
    };
    readonly frost: Frost | null;
    readonly labels: {
        texture: WebGLTexture;
        map: readonly [number, number, number, number];
    } | null;
    /** Blend over the target (composites) or replace it (the canvas, cleared first). */
    readonly blend: boolean;
    /**
     * How opaque to draw. The surface's own canvas is drawn opaque: CSS fades it with the
     * surface. Drawn into a higher surface's backdrop, it carries the surface's opacity.
     */
    readonly opacity: number;
    /** Leave out what is behind it (see `SurfaceFrame.through`). */
    readonly through?: boolean;
    /** Add to what is there: the second of two pictures, each drawn at its share. */
    readonly add?: boolean;
    /**
     * A hash of `surface.material` (see renderer.ts), so a draw can tell an equal material in
     * another object apart from a different one without comparing every field.
     */
    readonly materialLo?: number;
    readonly materialHi?: number;
}
export declare class GlassPass {
    private readonly gl;
    private readonly programs;
    private readonly pending;
    /**
     * Why a variant linked ahead of use failed. Kept until a frame draws with it, which reports it
     * then, as one that linked on first use would: one the scene never draws breaks nothing.
     */
    private readonly failed;
    private readonly box;
    private readonly radii;
    private readonly splits;
    private readonly shape;
    private readonly tint;
    private readonly light;
    private readonly glow;
    private readonly smoothing;
    private readonly empty;
    private readonly outlines;
    private bar;
    private batching;
    /** Whether links run in the background (`KHR_parallel_shader_compile`) and can be watched. */
    readonly parallel: boolean;
    private readonly completion;
    private readonly bound;
    /** Start compiling the primary glass program without stalling on LINK_STATUS. */
    static begin(gl: GL): PendingProgram;
    constructor(gl: GL, pending?: PendingProgram);
    private finish;
    /** Queue the programs needed together before the first blocking link check. */
    prepare(set: ShapeSet): void;
    /**
     * Start linking what in `order` (see `warmOrder`) is neither linked nor linking. Returns
     * whether any was started; false once every one of them has been.
     *
     * Where links can be watched all start at once, run in the background and `settle` takes them
     * in, so nothing waits for them. Elsewhere only the first is started, and the link is finished here, holding the worker until it is done:
     * call it only while the worker is idle.
     */
    warmNext(order: readonly GlassVariant[]): boolean;
    /**
     * Take in the links that have finished, never waiting for one where links can be watched (and
     * finishing every pending one where they can't). Returns whether any is still linking, or
     * waits for a `quiet` moment.
     */
    settle(quiet?: boolean): boolean;
    /**
     * Draw one empty pixel with a program that has just linked. Metal and D3D only build the final
     * pipeline at a program's first draw, 40 to 200 ms for these shaders: paid here, ahead of use,
     * the first touch of a control doesn't stall. Only `settle` calls it, between frames.
     */
    private prime;
    /** Whether drawing `variant` would wait for nothing. */
    isLinked(variant: GlassVariant): boolean;
    private begin;
    /** The variant this driver draws `variant`'s sets with. */
    private resolve;
    private variant;
    private programFor;
    /**
     * Draws until `endBatch` follow one another with no other pass between them, so state they
     * share (target, program, textures) is set once.
     */
    beginBatch(): void;
    endBatch(): void;
    private forget;
    draw(d: GlassDraw): void;
    private drawTab;
    private setLighting;
    private bind;
    /** The field of an outline, made when it is first drawn. The few last used are kept. */
    private outlineOf;
    private drawGlass;
    dispose(): void;
}
