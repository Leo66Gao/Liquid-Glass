import { type GL } from "./gl";
export interface Placement {
    readonly page: number;
    /** Texel position of the bitmap's top-left in its page. */
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
    /** Size of the page, for normalising texel coordinates. */
    readonly pageWidth: number;
    readonly pageHeight: number;
}
export declare class Atlas {
    private gl;
    private readonly entries;
    private pages;
    private pageSize;
    private maxSize;
    /**
     * Places released bitmaps left, by size, for the next ones of that size: photos scroll under glass
     * by the hundred, mostly in a few sizes. Another size won't do: what is left beside it would
     * show at its edges.
     */
    private readonly holes;
    /** Area of released bitmaps still occupying shelves; a repack reclaims it. */
    private dead;
    /** Bumped whenever a placement is made or moves, so instance data that baked texel coordinates is rebuilt. */
    generation: number;
    /** Bitmaps that could not be placed (too large or out of pages); reported once each. */
    readonly dropped: Set<number>;
    /** Whether this engine uploads canvas snapshots with straight alpha; probed asynchronously at startup. */
    private straightSnapshots;
    private straightProbe;
    private premultiplier;
    constructor(gl: GL);
    get(id: number): Placement | null;
    texture(page: number): WebGLTexture | null;
    /** Add or replace a bitmap. A replacement of the same size is written in place (video frames). */
    put(id: number, image: ImageBitmap, snapshot?: boolean): void;
    release(id: number): void;
    /**
     * Give back the pages that released bitmaps left mostly empty. A shelf never takes a bitmap
     * again once its own was released, so content scrolling under glass (captured, then released
     * as it leaves) fills page after page with holes. Once more than half of what the pages hold is
     * holes, everything is packed again into as few pages as it needs. Returns whether it was.
     */
    compact(): boolean;
    /** At rest, have a page ready for the pictures a scroll brings in, once the first ones are full. */
    reserve(): void;
    /** After a context restore: new pages, every retained bitmap uploaded again. */
    restore(gl: GL): void;
    /** Drop every scene bitmap and page while keeping the GL context's probe and premultiplier. */
    reset(): void;
    dispose(): void;
    private place;
    private allocate;
    private dedicate;
    private sharedPages;
    private addPage;
    private free;
    /** Re-place every bitmap, tallest first, into fresh pages. `skip` is placed by the caller. */
    private repack;
    private upload;
    /**
     * Kick off the 1 px straight-alpha probe into a PBO at startup so the GPU finishes it before the
     * first DOM capture arrives, avoiding an ~18 ms synchronous `readPixels` stall on frame 1.
     */
    private startStraightProbe;
    private dropStraightProbe;
    /** Upload a 1 px snapshot of 10% white and read it back: 255 is straight alpha, 26 premultiplied. */
    private straight;
    /**
     * Upload `image` to a scratch texture and draw it, premultiplied, into its place on a page.
     * Runs between frames (display patches, a restore), and every render pass sets the target,
     * program, viewport, scissor and blending it uses, so none of it is put back.
     */
    private premultiplied;
}
