import type { Appearance, Material, MaterialKind, Rgba } from "../protocol";
/**
 * The glass materials, set to match what NSGlassEffectView shows on macOS 27.3;
 * test/apple-tone.test.ts holds the grays that were measured.
 *
 * How the worker reads these numbers (render/shaders/glass.frag.glsl):
 * - The rim bends what is behind it inward along a circular lens profile (`bezel`, `pull`).
 * - That bent image is sharp on small glass and frosted on large (`sharp`, `frost`).
 * - Regular glass lays a veil of unbent frost over it (`lighten`, `fill`).
 * - The face sets the tone (`lift`, `gain`, `curve`, `saturation`).
 * - Light falls from straight above and below and stays put (`shine`, `sheen`), with a dark line
 *   just outside the edge, strongest on the flanks (`hairline`). Large glass also picks up color
 *   from its surroundings at the rim (`bleed`).
 */
export interface MaterialOptions {
    readonly kind: MaterialKind;
    readonly appearance: Appearance;
    /** Border box size, CSS px. */
    readonly width: number;
    readonly height: number;
    readonly tint: Rgba | null;
    /** iPhone glass: it takes a tint differently than a Mac's. */
    readonly touch?: boolean;
    /** 0..1: how dark the page behind a modal panel is, which its glass shows. */
    readonly dim?: number;
    /** 0..1: how far the glass has turned into a solid page, as a tall sheet does. */
    readonly solid?: number;
    /**
     * Glass that floats above the content (menus, dialogs) casts the deeper shadow those cast;
     * "popover" is the closer one of a popover with a tip. "sidebar" is the softer, thicker
     * glass of a sidebar, which casts none. "banner" is a notification: on a Mac a panel's
     * glass however short the bar is, on an iPhone a control's.
     */
    readonly floating?: Floating;
    /** How tinted regular glass is (see `TintAmount`). Default: "default", 0.5. */
    readonly tintAmount?: TintAmount;
    /**
     * 0..1: how far the shadow has moved from resting glass's towards floating glass's, as a
     * button's does while it opens into a menu panel.
     */
    readonly shadowLift?: number;
}
/** Glass above the content, and which shadow it casts. */
export type Floating = boolean | "popover" | "sidebar" | "banner";
/**
 * How tinted regular glass is: from 0, "clear" (more of what is behind shows through), to 1,
 * "tinted" (a stronger veil and a flatter face). "default" is 0.5, like the system's own slider.
 * Clear glass only gets hazier with it.
 */
export type TintAmount = number | "clear" | "default" | "tinted";
/** A `TintAmount` as a number in 0..1. */
export declare function tintAmountOf(amount: TintAmount | undefined): number;
/** Frost (Gaussian sigma, CSS px) of clear glass on floating panels, which carry text. */
export declare const CLEAR_PANEL_FROST = 3;
/** 0 at a control's size (64 px and under), 1 at a panel's (160 px and over). */
export declare function panelAmount(size: number): number;
/**
 * One frost serves every regular surface, whatever its size, so the worker blurs the page once.
 * Small glass uses it only as the veil; large glass refracts it too.
 */
export declare const FROST = 5;
/** How far apart the veil reads that frost, CSS px. Its four reads make a haze of about 11. */
export declare const VEIL_SPREAD = 14;
/**
 * The numbers below are measured from NSGlassEffectView on macOS 27.3.
 */
export declare function resolveMaterial(options: MaterialOptions): Material;
/**
 * How far a surface's drawing reaches past its border box: its shadow, and the ring a lifted
 * lens casts. Use it (rounded up) as the surface's bleed so nothing is cut off.
 */
export declare function materialReach(material: Material, lensHeight?: number): number;
