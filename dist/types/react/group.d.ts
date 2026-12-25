import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind, Rect } from "../protocol";
export interface GlassGroupProps extends ComponentPropsWithRef<"div"> {
    /** Default: the scene's material. */
    material?: MaterialKind;
    /** A CSS color laid over the glass. Its alpha is the strength. */
    tint?: string | null;
    /** Light or dark whatever the scene is. Default: the scene's. */
    appearance?: Appearance;
    /** The glass floats above content (a tab bar over a scrolling page). */
    floating?: boolean;
    /**
     * Container spacing in CSS px. Circular neighbours join at about
     * half this distance. Default 7.33.
     */
    spacing?: number;
    /** Draw all members' labels in the glass instead of using native text and icons. Default: false. */
    labelsInGlass?: boolean;
    /** The group's shadow will lift to a floating one (a menu): keep room for it from the start. */
    liftable?: boolean;
    /** Adapt to what is behind this group. Default: the scene's. */
    adaptive?: boolean;
}
/** Fraction of the merge radius remaining as the satellite pieces fold in. */
export declare const morphScale: WeakMap<HTMLElement, number>;
export declare const morphPose: WeakMap<HTMLElement, {
    x: number;
    y: number;
    scale: number;
}>;
export declare function morphRect(element: HTMLElement, host: HTMLElement): Rect;
type Point = {
    readonly x: number;
    readonly y: number;
};
/** Where the group was in its page in a frame, and each member's middle in the group, px. */
interface Places {
    readonly frame: number;
    readonly host: Point;
    readonly at: ReadonlyMap<number, {
        readonly x: number;
        readonly y: number;
    }>;
}
/** Whether two frames have the same members in the same places. */
export declare const samePlaces: (a: Places["at"], b: Places["at"]) => boolean;
/**
 * A group of glass that melts together. Put glass components inside it (a `GlassTabBar` and a
 * round `GlassButton` beside it, a row of buttons): they are drawn as one piece of glass whose
 * parts bridge when they come within `spacing` of each other, as when a pressed button grows
 * towards its neighbour. Lay the members out with CSS; the group is a plain `div`.
 */
export declare function GlassGroup({ material, tint, appearance, floating, spacing, labelsInGlass, liftable, adaptive, ref, children, ...props }: GlassGroupProps): import("react").JSX.Element;
export {};
