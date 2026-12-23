import type { Atlas } from "./atlas";
import type { DisplayListPatch, Item, Rgba, SurfacePlace } from "../protocol";
import { type Box } from "./rect";
/**
 * The worker's copy of the page's display list, and the instance data the item painter draws
 * from it. Everything here is CPU-side and survives a lost context; the painter re-uploads it.
 *
 * Items are grouped by owner (0 for the page, else a surface id) because each group is painted
 * into a different place: page items into the backdrop, a surface's items over its glass.
 */
/** Floats per instance: eight vec4 attributes (see items.vert.glsl). */
export declare const INSTANCE_FLOATS = 32;
export declare const KIND_BOX = 0;
export declare const KIND_BITMAP = 1;
export declare const KIND_SHADOW = 2;
/** How many atlas pages one draw call can read. */
export declare const RUN_PAGES = 4;
/** Consecutive instances drawn with one set of atlas pages bound (none: no bitmaps). */
export interface Run {
    readonly start: number;
    readonly count: number;
    /** An item's place in this list is its `aOwner.y`. */
    readonly pages: readonly number[];
}
export interface Group {
    readonly owner: number;
    readonly runs: readonly Run[];
    readonly count: number;
}
export declare class DisplayList {
    readonly items: Map<number, Item>;
    private readonly clips;
    private readonly scrollers;
    backdrop: Rgba;
    /** Bumps whenever the clip table may have changed. */
    clipVersion: number;
    /** Bumps when anything the page layer shows changes (page items, clips, scrollers, backdrop). */
    pageVersion: number;
    /**
     * Where the page changed, newest last. Glass that reads none of these boxes looks the same and
     * is not redrawn.
     */
    private damage;
    /** Every page version up to this one may have touched anything. */
    private damageFloor;
    private readonly ownerVersions;
    private readonly anchors;
    private readonly waitingAnchor;
    /** Which owners draw each bitmap, so a new frame of a bitmap invalidates only them. */
    private bitmapOwners;
    private instancesStale;
    private builtGeneration;
    private instanceBacking;
    private instanceData;
    private groups;
    /** Per item key: its slice in `instanceData`, enabling in-place bufferSubData updates. */
    private itemSlots;
    private dirtyStart;
    private dirtyEnd;
    /** Dense slot per owning surface (0 is the page), the row of its transform in the owner table. */
    private slots;
    private clipIndex;
    private clipTable;
    private clipsStale;
    private scrollerIndex;
    private scrollerParent;
    private scrollerDepth;
    private scrollersStale;
    /** Scratch for `scrollOffsets`, and the offsets it returns. */
    private ownOffsets;
    private resolved;
    private offsets;
    /** Per owner: the shallowest scroller its items use, whose movement the surface itself shows. */
    private baseScroller;
    /** Per owner: what of it scrolls together, inside the same clips (see `scrollStamp`). */
    private moving;
    private movingStale;
    apply(patch: DisplayListPatch, atlas: Atlas): void;
    /** Clear all scene display-list state when reusing a pooled worker. */
    reset(): void;
    private patchItemInPlace;
    /** After a lost context: the next `instances` call rebuilds everything for new GPU buffers. */
    invalidate(): void;
    ownerVersion(owner: number): number;
    /**
     * Give items that arrived since the last frame the anchor of their surface in this frame.
     * `offsets` are this frame's scroll offsets (see `scrollOffsets`). Owned items are compared in
     * capture coordinates less their base scroller's offset, so the anchor is taken in that space
     * too: where the surface is on screen, less how far its base scroller has moved by now.
     */
    assignAnchors(surfaces: readonly SurfacePlace[], offsets: Float32Array): void;
    /** Instance data for every owner, rebuilt or patched in place only after a change. */
    instances(atlas: Atlas): {
        data: Float32Array;
        groups: ReadonlyMap<number, Group>;
        rebuilt: boolean;
        dirtyStart: number;
        dirtyEnd: number;
    };
    /** Clip table: three texels per clip (rect, radii, [scroller, parent, 0, 0]). */
    clipData(): {
        data: Float32Array;
        count: number;
    };
    /**
     * `offsets` (see `scrollOffsets`) with the third number of every scroller inside `scroller`
     * (itself included) set to 1, for painting only what scrolls there; none inside `except`.
     */
    within(offsets: Float32Array, scroller: number, except?: number): Float32Array;
    /**
     * Per scroller index, the cumulative distance its content has moved on screen since capture,
     * from the frame's [id, dx, dy, ...] scroll-position deltas. Content moves opposite to the
     * scroll position, and a nested scroller carries every ancestor's movement too. The result is
     * one array rewritten by every call: copy what must outlive the next.
     */
    scrollOffsets(scroll: Float32Array): Float32Array;
    /** Index of the scroller whose movement an owner's surface already shows by moving. */
    ownerBaseScroller(owner: number): number;
    /** Owner id to its slot in the owner table, as baked into the instances. */
    ownerSlots(): ReadonlyMap<number, number>;
    /** A change to an owner's items; for the page, `item` says where (null or none: anywhere). */
    private bump;
    /**
     * The newest page version that changed anything inside `read` (screen CSS px), given this
     * frame's scroll offsets. Equal stamps mean the page looks the same there.
     */
    pageStamp(read: Box, offsets: Float32Array): number;
    /**
     * Hand `write` numbers that change whenever scrolling moves something of `owner` that shows in
     * `read` (screen CSS px). Without `read` it answers for a surface's own items, wherever they
     * are, relative to the surface: one that is only carried along by a scroller stays the same.
     * With `x` and `y`, what `read` holds counts from that point.
     */
    scrollStamp(owner: number, offsets: Float32Array, read: Box | null, write: (value: number) => void, x?: number, y?: number): void;
    private buildMoving;
    /** Everything drawn inside `changed` clips, or clips nested in them. */
    private bumpClipped;
    private bumpAll;
    private ensureTables;
    private buildScrollers;
    private buildClips;
    private build;
    private writeCommon;
    private writeBox;
    private writeShadow;
    private writeBitmap;
}
export declare function surfaceScale(surface: SurfacePlace): [number, number];
