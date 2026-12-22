import type { RefObject } from "react";
import { type Spring } from "../core/spring";
import type { Rect } from "../protocol";
import type { GlassScene, GlassSurfaceHandle } from "../scene/scene";
import { type PanelGeometry } from "./panel-morph";
/** Where a side submenu starts growing from: this share of its size. */
export declare const SEED = 0.4;
/** How far a stacked submenu starts inside the menu's edges, px. */
export declare const STACK_INSET = 6;
/** How long choosing a row takes to put the whole stack away, ms. */
export declare const DISMISS_MS = 84;
export interface SubmenuFrame {
    /** The glass, in the panel's px. */
    readonly box: Rect;
    readonly corner: number;
    readonly alpha: number;
    /** How visible its rows are. */
    readonly rows: number;
}
/** A submenu at `p` of its way open: a stacked one unrolls, one beside its row grows out of it. */
export declare function submenuFrame(p: number, { panel, side }: PanelGeometry, stacked: boolean, radius: number): SubmenuFrame;
/** The menu a stacked submenu lies on, set back a little and dimmed. */
export declare function recede(parent: HTMLElement | null, labels: HTMLElement | null, p: number): void;
/**
 * Open or close a submenu on iOS. The page paints at half the glass's rate there, so only the
 * submenu's glass moves, drawn live; its rows fade in where they are, clipped to it. The menu
 * under a stacked one keeps its picture while it steps back: 3% smaller, it is not worth drawing
 * all of its glass again on every frame.
 */
export declare function animateSubmenu({ state, opening, dismissing, stacked, geometry, scene, surface, mask, parent, labels, row, radius, onClosed, }: {
    /** Already on its way to where it goes. */
    state: Spring;
    opening: boolean;
    /** A row was chosen, so the stack goes away as a whole. */
    dismissing: boolean;
    stacked: boolean;
    geometry: RefObject<PanelGeometry | null>;
    scene: GlassScene;
    surface: GlassSurfaceHandle;
    mask: HTMLElement;
    parent: HTMLElement | null;
    labels: HTMLElement | null;
    /** The row a stacked submenu repeats at its top: one fades as the other comes. */
    row: HTMLElement | null;
    radius: number;
    onClosed: () => void;
}): () => void;
