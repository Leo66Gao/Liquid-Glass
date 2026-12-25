import type { ComponentPropsWithRef, RefObject } from "react";
import type { Appearance, MaterialKind } from "../protocol";
import type { RadiusSpec } from "../core/geometry";
import type { BarFold } from "./tabbar-fold";
export interface GlassSegmentedProps extends Omit<ComponentPropsWithRef<"div">, "onChange" | "defaultValue" | "role"> {
    /** The selected segment, if you keep it yourself. */
    value?: string | null;
    /** The segment selected at first. */
    defaultValue?: string | null;
    /** Called with the segment that was picked. */
    onValueChange?: (value: string) => void;
    /** Tabs (`tablist`/`tab`) or a choice (`radiogroup`/`radio`). Default: "tabs". */
    kind?: "tabs" | "radio";
    /** Dims it and ignores input. Default: false. */
    disabled?: boolean;
    /**
     * Highlights along the rim that follow the pointer, or the device's tilt where the browser
     * reports it. Default: the scene's.
     */
    specular?: boolean;
    /** Default: the scene's material. */
    material?: MaterialKind;
    /** A CSS color laid over the glass. Its alpha is the strength. */
    tint?: string | null;
    /** The bar's corners. Default: "capsule". */
    radius?: RadiusSpec;
    /** The pill's corners. Default: the bar's less the pill's inset, concentric with the bar. */
    segmentRadius?: RadiusSpec;
    /**
     * Draw labels in the glass instead of using native text and icons, so the lifted lens
     * magnifies and bends them at its rim. Default: true.
     */
    labelsInGlass?: boolean;
    /** How far the glass may draw outside the element, in pixels. Default: room for its shadow. */
    bleed?: number;
    /**
     * The bar casts a floating shadow and uses the tab bar's lens motion. Default: false.
     */
    floating?: boolean;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** With `kind="radio"`, submit the value in forms under this name. */
    name?: string;
}
/**
 * A segmented control or tab bar. The selected segment sits on a glass pill; pressing lifts it
 * into a magnifying lens that can be dragged between segments, stretching the bar at its ends,
 * and settles on the nearest segment. Keyboard: arrows, Home and End move and select.
 *
 * On an iPhone it is Apple's there: a solid pill on a plain track, glass only while touched. Give
 * it a material, tint or radius, or make it floating, for a bar of glass.
 */
export declare function GlassSegmented({ value: valueProp, defaultValue, onValueChange, ...props }: GlassSegmentedProps): import("react").JSX.Element;
/** @internal The bar of glass, which tab bars are made of too. */
export declare function SegmentedBar({ value: valueProp, defaultValue, onValueChange, kind, disabled, specular, material, tint, radius, segmentRadius, labelsInGlass, bleed, floating, appearance, name, ref, children, onPointerDown, onPointerMove, onPointerLeave, onPointerUp, onPointerCancel, onLostPointerCapture, onKeyDown, fold, ...props }: GlassSegmentedProps & {
    /** @internal The tab bar's minimize motion, which reshapes the glass while it is set. */
    fold?: RefObject<BarFold | null>;
}): import("react").JSX.Element;
export interface GlassSegmentedItemProps extends Omit<ComponentPropsWithRef<"button">, "value" | "role"> {
    /** What `onValueChange` is called with. */
    value: string;
}
/** One segment: a real button, a `tab` or a `radio` by the control's kind. */
export declare function GlassSegmentedItem({ value, disabled, onClick, children, ...props }: GlassSegmentedItemProps): import("react").JSX.Element;
