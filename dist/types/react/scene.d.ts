import { type GlassHapticHandler } from "./haptics";
import type { ComponentPropsWithRef } from "react";
import type { TintAmount } from "../core/material";
import type { Appearance, MaterialKind, Platform } from "../protocol";
import type { GlassScene as Scene } from "../scene/scene";
export interface GlassSceneProps extends ComponentPropsWithRef<"div"> {
    /** Default material for surfaces. Default: "regular". */
    material?: MaterialKind;
    /** Light or dark. Default: "auto", as the system is set. */
    appearance?: Appearance | "auto";
    /**
     * Whose version of the glass: a Mac's or an iPhone's colors, sizes, pop-up places and motion.
     * Default: "auto", the iPhone's on touch screens and the Mac's under a mouse.
     */
    platform?: Platform | "auto";
    /**
     * How tinted regular glass is: "clear", "tinted",
     * or 0 (clear) to 1 (tinted). Default: "default" (0.5). The clear material doesn't take it.
     */
    tintAmount?: TintAmount;
    /** CSS color drawn where the page is transparent. Default: the first opaque background up the tree. */
    backdrop?: string;
    /**
     * Go further than Apple for readability: small regular glass turns light or dark with what is
     * behind it, and clear glass dims bright content. Default: "auto", as Apple does: neither.
     */
    toneFlips?: "auto" | boolean;
    /**
     * Adapt glass to what is behind it (its shadow and veil deepen over text). Default: true.
     */
    adaptive?: boolean;
    /** Highlights that follow the pointer (or device tilt) on every surface. Default: false. */
    specular?: boolean;
    /** Capture a wider ancestor for overlays that render in a portal, such as document.body. */
    captureRoot?: HTMLElement;
    /** Called when a control would tap an iPhone's haptics. Nothing vibrates without it. */
    onHaptic?: GlassHapticHandler;
    /**
     * Capture the scene's closest ancestor matching this selector (its scroller, say), found when
     * the scene mounts: unlike `captureRoot` it needs no render that has already found the element.
     * `captureRoot` wins when both are given.
     */
    captureClosest?: string;
    /** Count frames and timings for `useGlassTelemetry`. Default: false. */
    telemetry?: boolean;
}
/**
 * Starts loading the engine and warming a renderer now, ahead of the next `<GlassScene>`, so
 * glass is drawn sooner after it mounts. Call it as early as the app starts, and again ahead of a
 * scene that mounts later (a popover's, when the pointer reaches its trigger): every scene has a
 * renderer of its own, and the one warmed here is taken by the next scene to mount.
 */
export declare const preloadGlassEngine: () => void;
type SceneOptions = Parameters<Scene["configure"]>[0];
/** Whether configuring a scene made with `a` to `b` would change nothing. */
export declare function sameSceneOptions(a: SceneOptions, b: SceneOptions): boolean;
/**
 * The root of an app with glass. Its children are the content glass refracts; glass surfaces
 * anywhere inside it are drawn by one renderer. The engine (scene, capture, renderer, motion)
 * loads when the first scene mounts; until then components render as plain DOM and
 * `useGlassScene()` returns null.
 */
export declare function GlassScene({ captureRoot, captureClosest, material, onHaptic, appearance, tintAmount, backdrop, telemetry, adaptive, toneFlips, platform, specular, children, ref, ...props }: GlassSceneProps): import("react").JSX.Element;
export {};
