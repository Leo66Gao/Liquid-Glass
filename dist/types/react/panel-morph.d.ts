import { morphFrame, type Morph } from "../motion/menu";
import type { Rect, Rgba } from "../protocol";
import type { GlassScene, GlassSurfaceHandle } from "../scene/scene";
export type PanelGeometry = Pick<Parameters<typeof morphFrame>[1], "panel" | "button" | "side">;
export declare function menuBody(rect: Rect, radius: number, merge: number, alpha?: number, tint?: Rgba | null): {
    role: "body";
    rect: Rect;
    radii: readonly [number, number, number, number];
    lift: number;
    magnify: number;
    alpha: number;
    merge: number;
    tint: Rgba | null;
    light: number;
};
export declare function resetTrigger(trigger: HTMLElement): void;
export declare function syncFaceProxy(host: HTMLElement | null, button: Rect, trigger: HTMLElement): void;
/**
 * Holds back what the page paints until the glass drawn with it is on screen: the worker shows a
 * frame a little after its tick. Gives the newest value whose glass is up, or nothing if no new
 * one is.
 */
export declare function createGlassFollower<T>(): {
    /** Whether the worker has shown any of these frames yet. */
    readonly visible: boolean;
    push(scene: GlassScene, surface: GlassSurfaceHandle, value: T): T | undefined;
};
/**
 * While a panel moves or changes shape on iOS, its glass controls keep the pictures they have:
 * drawing each of them again costs more than a frame. Returns what ends it, once.
 */
export declare function holdControls(scene: GlassScene | null, panel: HTMLElement): () => void;
/** A single clock for the merging glass bodies, the trigger face and the clipped content. */
export declare function animatePanelMorph({ state, opening, geometry, trigger, mask, inner, proxy, scene, surface, radius, replace, popupTint, immediate, onClosed, }: {
    state: Morph;
    opening: boolean;
    geometry: React.RefObject<PanelGeometry | null>;
    trigger: HTMLElement;
    mask: HTMLElement;
    inner: HTMLElement;
    proxy: React.RefObject<HTMLElement | null>;
    scene: GlassScene | null;
    surface: GlassSurfaceHandle | null;
    radius: number;
    replace: boolean;
    popupTint?: React.RefObject<string | null | undefined>;
    immediate?: boolean;
    onClosed: () => void;
}): (() => void) | undefined;
