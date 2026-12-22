import { type Spring } from "../../core/spring";
import type { Rect } from "../../protocol";
import type { GlassScene } from "../scene";
export declare const panelAnimationId = "lg-panel";
export declare const panelBoxes: WeakMap<HTMLElement, Rect>;
/** A popover's mask and an alert's content only clip and fade children already in place, and a menu
 * stepping back under a submenu keeps its picture. Both observers resume normal tracking when the
 * panel invalidates on release. */
export declare function isRevealStyle({ attributeName, target }: MutationRecord): boolean;
/**
 * Undo the panel's presentation scale for glass controls drawn inside it. The division leaves
 * them a hair off, differently at every scale, and the worker draws whatever moves again: snapped,
 * they stay where they are laid out.
 */
export declare function panelChildBox(child: DOMRect, panel: DOMRect, destination: Rect): Rect;
export interface PanelTrack<T = number> {
    element: HTMLElement;
    frame: (progress: T) => Keyframe;
}
export declare const panelSampleHz = 60;
export declare function springSamples(state: Spring): number[];
export interface Playback {
    stop(): void;
    /** Have the first value show at `at` (`performance.now()` time), instead of right away. */
    startAt(at: number): void;
}
/** Play all tracks on one timeline, retaining the closing frame until unmount. */
export declare function playTracks<T>(scene: GlassScene, tracks: PanelTrack<T>[], values: T[], { releaseOnFinish, interrupt, done, }?: {
    releaseOnFinish?: boolean;
    interrupt?: (seconds: number) => void;
    done?: () => void;
}): Playback | null;
