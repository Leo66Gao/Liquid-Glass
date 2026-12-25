import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind, Rect } from "../protocol";
export interface GlassGroupProps extends ComponentPropsWithRef<"div"> {
    material?: MaterialKind;
    tint?: string | null;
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
/** Where each member's middle was in a frame, in the group's px. */
interface Places {
    readonly frame: number;
    readonly at: ReadonlyMap<number, {
        readonly x: number;
        readonly y: number;
    }>;
}
/**
 * How far to move the group's picture so it lies closest to its members. A picture shows them as
 * they were a frame ago, and while they move apart each is off by its own distance: moving the
 * picture by the middle of those leaves the farthest one half as far off.
 */
export declare function pictureShift(now: Places["at"], then: Places["at"]): {
    readonly x: number;
    readonly y: number;
};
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
