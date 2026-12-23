import { type RefObject } from "react";
import type { Shape } from "../protocol";
import type { GlassSurfaceHandle } from "../scene/scene";
import { type PanelGeometry } from "./panel-morph";
type ElementRef = RefObject<HTMLElement | null>;
/** The popover's glass at `v` of its way open. */
export declare function growingCallout(v: number, { panel, button }: PanelGeometry, radius: number, arrow: boolean, ios?: boolean): Shape[];
/**
 * Standard popovers scale as a unit. On iOS, where the page paints at half the glass's rate, only
 * the glass does, drawn live; the content fades in where it is laid out, clipped to the glass.
 * Only the CSS fallback scales a replacement.
 */
export declare function usePanelTransition({ enabled, open, panel, mask, inner, trigger, geometry, surface, held, radius, arrow, replace, onClosed, }: {
    enabled: boolean;
    open: boolean;
    panel: ElementRef;
    mask: ElementRef;
    inner: ElementRef;
    trigger: ElementRef;
    geometry: RefObject<PanelGeometry | null>;
    surface: GlassSurfaceHandle | null;
    held: RefObject<Shape[] | null>;
    radius: number;
    arrow: boolean;
    replace: boolean;
    onClosed: () => void;
}): void;
export {};
