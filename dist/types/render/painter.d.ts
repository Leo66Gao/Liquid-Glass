import type { Atlas } from "./atlas";
import { type DisplayList } from "./display-list";
import { type GL, type PendingProgram } from "./gl";
import type { Box } from "./rect";
export interface PaintTarget {
    readonly framebuffer: WebGLFramebuffer;
    readonly width: number;
    readonly height: number;
}
export interface PaintOptions {
    /** 0: viewport (screen CSS px); 1: one surface's canvas space, for labels drawn in glass. */
    readonly space: 0 | 1;
    /** In surface space: where the surface's local (0, 0) lands, CSS px (the bleed). */
    readonly localOrigin: readonly [number, number];
    /** Target device px per CSS px. */
    readonly scale: number;
    /** Device-px region to paint; everything else is left alone. */
    readonly region: Box;
    /**
     * Paint only the page's items in the scrollers this table marks (see `DisplayList.within`),
     * none of any surface's.
     */
    readonly only?: Float32Array;
}
/**
 * Draws display list items (boxes, shadows, bitmaps) with instanced quads. It holds the GPU
 * copies of the instance data and of the per-frame tables the vertex shader reads: scroll
 * offsets and the current transform of every surface that owns items.
 */
export declare class ItemPainter {
    private readonly gl;
    private readonly program;
    private readonly u;
    private readonly vaos;
    private readonly buffer;
    private readonly scroll;
    private readonly scrollOnly;
    private readonly owners;
    private readonly clips;
    private readonly empty;
    private groups;
    private clipVersion;
    /**
     * This frame's tables, uploaded only once a paint reads them: the scroll offsets when their
     * version moved, the owner table (built on demand) when items of a surface are painted.
     */
    private frameScroll;
    private frameScrollVersion;
    private uploadedScrollVersion;
    private frameOwners;
    private ownersStale;
    static begin(gl: GL): PendingProgram;
    constructor(gl: GL, pending?: PendingProgram);
    private clearVaos;
    private vaoFor;
    /** Bring instance data and the clip table up to date with the display list. */
    sync(list: DisplayList, atlas: Atlas, clipVersion: number): void;
    /**
     * Per-frame tables: scroll offsets per scroller (equal versions hold equal offsets), and the
     * transform and base offset per owner slot, built by `owners` if a surface's items are painted.
     */
    setFrame(scrollOffsets: Float32Array, scrollVersion: number, owners: () => Float32Array): void;
    hasItems(owner: number): boolean;
    /** Paint one owner's items into `target`, blended over what is there. */
    paint(owner: number, target: PaintTarget, options: PaintOptions, atlas: Atlas): void;
    /** Paint several surface owners' items into `target` in one GL state setup. */
    paintMany(owners: readonly number[], target: PaintTarget, options: PaintOptions, atlas: Atlas): void;
    private drawRuns;
    /** Drop scene VAOs and versions while keeping the compiled shader and GL buffers for pooling. */
    reset(): void;
    dispose(): void;
    private beginPaint;
    private bind;
}
