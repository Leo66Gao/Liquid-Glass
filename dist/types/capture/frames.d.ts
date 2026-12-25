/**
 * Scrollers and clips. Scroller 0 is the viewport. Scroller 1 is "fixed to the viewport": its
 * delta is always minus the viewport's, so items in it (position: fixed, the top layer) stay put
 * when the page scrolls, because the worker adds a scroller's parents' deltas to its own.
 *
 * Every scroller remembers its scroll position when first seen (its base); geometry is stored
 * relative to that ("normalised"), and each frame sends how far each scroller has moved since.
 *
 * A drawn `position: sticky` box is a scroller too (`pinned`): it slides over what it is in as that
 * scrolls. Sending how far it slid moves its items; reading them again on every frame would also
 * count as new content behind any glass near it.
 */
import type { Clip, Radii, Rect, Scroller } from "../protocol";
import type { ElementRecord } from "./types";
export declare const VIEWPORT = 0;
export declare const FIXED = 1;
export interface ScrollerState {
    readonly id: number;
    readonly el: Element | null;
    parent: number;
    baseX: number;
    baseY: number;
    /** Screen px per CSS px of scrolling (an ancestor's transform scale). */
    zoom: number;
    /** Capture window for the content, normalised; null until computed. */
    cull: Rect | null;
    /** The scroller's own clip (its padding box), or 0 for the viewport. */
    clip: number;
    /** Where it was when `cull` was chosen, when, and how far ahead of it that reaches (see `recull`). */
    pace?: {
        readonly x: number;
        readonly y: number;
        readonly at: number;
        readonly aheadX: number;
        readonly aheadY: number;
    };
    readonly sticky: Set<ElementRecord>;
    /** `el` is a sticky box that moves as a whole, not something that scrolls. */
    readonly pinned: boolean;
    /** Scrolled since the window was last checked. */
    moved: boolean;
}
export declare class Frames {
    readonly scrollers: Map<number, ScrollerState>;
    private readonly scrollerOf;
    private readonly pinOf;
    private readonly clips;
    private readonly clipOf;
    private nextScroller;
    private nextClip;
    private readonly changedScrollers;
    private readonly changedClips;
    private readonly chains;
    constructor();
    private state;
    /** Forget cached chain deltas; scroll positions are read again. Call at the start of a pass. */
    begin(): void;
    /** How far a scroller's content has scrolled since its base, in screen px. */
    own(id: number): {
        x: number;
        y: number;
    };
    /** Where a sticky box is now, counted from its parent scroller's base. Reads live positions. */
    private place;
    /** The scroller that carries a sticky box and what is in it. */
    pin(el: Element, parent: number): number;
    /** Stop following a sticky box: it is no longer drawn. */
    unpin(el: Element): void;
    isPinned(id: number): boolean;
    /** Total movement of a scroller and all its ancestors since their bases. */
    chain(id: number): {
        x: number;
        y: number;
    };
    /** A rect read now, in a scroller's normalised coordinates. */
    normalise(rect: {
        left: number;
        top: number;
        width: number;
        height: number;
    }, scroller: number): Rect;
    scrollerFor(el: Element): ScrollerState | undefined;
    /** The scroller an element creates, made on first sight with the current position as base. */
    ensureScroller(el: Element, parent: number, zoom: number, clip: number): ScrollerState;
    /** The clip an element creates; rect in the normalised coordinates of `scroller`. */
    ensureClip(el: Element, parent: number, scroller: number, rect: Rect, radii: Radii): number;
    clipRect(id: number): Rect | null;
    clipScroller(id: number): number;
    /** Move a clip with its element (a rigid layout shift). */
    shiftClip(id: number, dx: number, dy: number): void;
    /** Flat [id, dx, dy, ...] scroll movement per scroller since its base. */
    deltas(): Float32Array;
    /** Whether `deltas()` would now differ from `previous`, without making a new array. */
    movedFrom(previous: Float32Array): boolean;
    private fillDeltas;
    /** Drop scrollers and clips of elements that left the document. */
    prune(): void;
    hasChanges(): boolean;
    /** Scrollers and clips to send: every one on a reset, else the changed ones. */
    take(all: boolean): {
        scrollers: Scroller[];
        clips: Clip[];
    };
}
