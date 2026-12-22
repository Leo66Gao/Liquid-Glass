/**
 * Reading a surface's box from the DOM, and the placeholder canvas it is drawn into.
 */
import type { Radii, Rect, Shape } from "../protocol";
/** The element's computed corner radii, fitted to its size the way CSS does. */
export declare function computedRadii(style: CSSStyleDeclaration, width: number, height: number): Radii;
/**
 * Whether a surface with a non-zero layout box is painted by the browser. Hidden subtrees
 * (`visibility: hidden`, `content-visibility: hidden`) keep non-zero `offsetWidth`/`offsetHeight`,
 * so layout size alone would leave surfaces in inactive kept tabs drawing behind visible glass.
 */
export declare function isSurfaceVisible(element: {
    checkVisibility?: HTMLElement["checkVisibility"];
}, style: Pick<CSSStyleDeclaration, "visibility" | "contentVisibility">): boolean;
/**
 * The product of the opacity of an element and all its ancestors. `style` is the element's own
 * computed style when the caller already has it.
 */
export declare function opacityProduct(element: Element, cache: Map<Element, number>, style?: CSSStyleDeclaration): number;
/** The placeholder canvas a surface is drawn into: first child, behind the surface's content. */
export declare function createSurfaceCanvas(element: HTMLElement): HTMLCanvasElement;
export type Bleed = readonly [top: number, right: number, bottom: number, left: number];
/**
 * Whether a surface can change anything inside the viewport: its canvas (border box and bleed)
 * or what its shapes read, with the frost's reach, meets it. Never tighter than the renderer,
 * which leaves out a surface only when both miss: this counts every shape, not only the ones
 * drawn, the largest frost cell, and a pixel more.
 */
export declare function reachesViewport(screen: Rect, size: {
    readonly width: number;
    readonly height: number;
}, bleed: Bleed, shapes: readonly Shape[], frost: number, viewport: {
    readonly width: number;
    readonly height: number;
}): boolean;
/**
 * Where a surface's canvas lives.
 *
 * - "child": the surface's first child, `position: absolute`, behind the surface's content
 *   (`z-index: -1` in the surface's own stacking context). The compositor moves, scales and
 *   fades it with the surface, so CSS transforms and opacity need nothing from script.
 * - "sibling": just before the surface, for surfaces that clip or scroll their content (any
 *   `overflow` but `visible`). As a child the canvas would be clipped (no shadow, square
 *   corners), add to the scroll range and scroll with the content. As the previous sibling it
 *   shares the surface's containing block and stacking level, so it sits right below it; the
 *   surface's transform and opacity are copied to it every frame.
 */
export type CanvasHost = "child" | "sibling";
/** Whether an element clips its content, which would clip a canvas inside it. */
export declare function clipsContent(style: CSSStyleDeclaration): boolean;
/** Put the canvas where its host mode says, if it isn't there already. */
export declare function placeCanvas(canvas: HTMLCanvasElement, element: HTMLElement, host: CanvasHost): void;
/** Inline styles a sibling canvas takes over from its surface; reset when it moves back inside. */
declare const SIBLING_STYLES: readonly ["position", "zIndex", "transform", "transformOrigin", "opacity", "visibility"];
export declare function resetSiblingStyles(canvas: HTMLCanvasElement): void;
/**
 * Where the canvas goes. As a child, absolute positions are relative to the surface's padding
 * box while shapes are in its border box, so the canvas is offset by the border as well as the
 * bleed. As a sibling, it shares the surface's containing block: offsetLeft/Top place it.
 */
export declare function canvasGeometry(size: {
    width: number;
    height: number;
}, border: {
    left: number;
    top: number;
}, bleed: Bleed, host: CanvasHost, offset: {
    left: number;
    top: number;
}): {
    left: number;
    top: number;
    width: number;
    height: number;
};
/**
 * Which of the `boxes` a resized canvas is waiting to take (oldest first) belongs to the picture
 * it shows now, or -1 while that is still the picture of the box it has.
 *
 * A picture is told by its size. Large glass on iOS may be handed one of another size than its box
 * (see `handOver` in the renderer), which fits none of them: its frame tells it instead, as the
 * page hears which was `presented` at about the time it shows.
 */
export declare function deliveredBox(canvas: HTMLCanvasElement, boxes: readonly {
    readonly pixels: {
        readonly width: number;
        readonly height: number;
    };
    readonly frame: number;
}[], presented: number, dpr: number): number;
/**
 * The CSS a sibling canvas needs to sit and move exactly like its surface: the same stacking
 * level, the surface's own opacity (its ancestors' applies to both), and every transform
 * (`transform`, `translate`, `rotate`, `scale`) folded into one, about the same origin.
 * Percentages in `translate` are of the surface's box, so they are resolved here.
 */
export declare function siblingStyles(style: CSSStyleDeclaration, size: {
    width: number;
    height: number;
}, bleed: Bleed): Record<(typeof SIBLING_STYLES)[number], string>;
export {};
