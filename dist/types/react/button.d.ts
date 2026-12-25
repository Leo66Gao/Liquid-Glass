import type { ComponentPropsWithRef, PointerEvent } from "react";
import type { Appearance, MaterialKind } from "../protocol";
import type { RadiusSpec } from "../core/geometry";
import type { GlassSurfaceHandle } from "../scene/scene";
export interface GlassButtonProps extends ComponentPropsWithRef<"button"> {
    /**
     * Highlights along the rim that follow the pointer, or the device's tilt where the browser
     * reports it. Default: the scene's.
     */
    specular?: boolean;
    /** Plain glass by default. Prominent supplies a blue tint unless overridden. */
    variant?: "plain" | "prominent";
    /** Default: the scene's material. */
    material?: MaterialKind;
    /** A CSS color laid over the glass. Its alpha is the strength. */
    tint?: string | null;
    /** Default: the button's own border-radius. */
    radius?: RadiusSpec;
    /** Draw text and icons in the glass, so a lens can bend them. */
    labelsInGlass?: boolean;
    /** How far the glass may draw outside the element, in pixels. Default: room for its shadow. */
    bleed?: number;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** Adapt to what is behind this button. Default: the scene's. */
    adaptive?: boolean;
    /**
     * Scale at full press. By default the long side grows by 3 px under a mouse, up to 16 px under a finger.
     */
    pressScale?: number;
}
/**
 * A real `<button>` that is glass. A mouse press swells and lights it at once, as on a Mac, whatever
 * its material or tint. A touch press stretches with the finger and rebounds.
 */
export declare function GlassButton({ specular, material, variant, tint: ownTint, radius, labelsInGlass, bleed, appearance, adaptive, pressScale, ref, type, children, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, onKeyDown, onKeyUp, onBlur, ...props }: GlassButtonProps): import("react").JSX.Element;
/**
 * A native action on an existing piece of glass. Deform its own face without
 * creating a canvas or changing which button receives the click on release.
 */
export declare function ActionButton({ onPointerDown, disabled, ...props }: ComponentPropsWithRef<"button">): import("react").JSX.Element;
/** Animate the entire element for native actions and custom pressable surfaces. */
export declare function useActionPress(disabled?: boolean, kind?: "action" | "surface" | "row", surface?: GlassSurfaceHandle | null): (event: PointerEvent<HTMLElement>) => void;
