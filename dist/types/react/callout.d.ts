import type { ComponentPropsWithRef, RefObject } from "react";
import type { Floating } from "../core/material";
import type { Appearance, MaterialKind, Radii, Rect, Shape } from "../protocol";
export interface GlassCalloutProps extends ComponentPropsWithRef<"div"> {
    /**
     * The element the tip points at: the tip sits on whichever edge faces its centre, across from
     * it. Without one, or with its centre inside the callout, there is no tip.
     */
    pointAt?: Element | null;
    /** Corner radius, px. Default: 22. */
    radius?: number;
    /** Default: the scene's material. */
    material?: MaterialKind;
    /** CSS color mixed into the panel and its tip. */
    tint?: string | null;
    /** Light or dark glass whatever the scene's appearance. */
    appearance?: Appearance;
    /** Adapt to what is behind this callout. Default: the scene's. */
    adaptive?: boolean;
}
/** The tip's box in the callout's px, on the edge facing `target`, or null if none faces it. */
export declare function tipRect(size: {
    width: number;
    height: number;
}, radius: number, target: Rect): {
    x: number;
    y: number;
    width: number;
    height: number;
} | null;
/** The iPhone's tip where `tipRect` put a Mac's. */
export declare function pointRect(size: {
    width: number;
    height: number;
}, tip: Rect): Rect;
/** The panel and its tip in one field, so the rim runs continuously around both. */
export declare function calloutShapes(size: {
    width: number;
    height: number;
}, radii: Radii, tip: Rect | null, ios?: boolean): Shape[];
/**
 * A floating panel of glass with a tip that points at what it came from (a popover's trigger).
 * The tip is part of the same glass, so the rim runs on around it. Give it its own scroller
 * inside: glass that scrolls its content moves its canvas out of the panel.
 */
export declare function GlassCallout({ pointAt, radius, material, tint, appearance, adaptive, ref, children, ...rest }: GlassCalloutProps): import("react").JSX.Element;
export declare function useCalloutSurface({ pointAt, radius, material, tint, appearance, adaptive, ref, held, floating, }: GlassCalloutProps & {
    floating?: Floating;
    /** Shapes a popover draws while it opens or closes, in place of the resting ones. */
    held?: RefObject<Shape[] | null>;
}): {
    merged: import("react").RefCallback<HTMLDivElement>;
    surface: import("..").GlassSurfaceHandle | null;
};
