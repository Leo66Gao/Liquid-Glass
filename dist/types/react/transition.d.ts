import { type Ahead } from "../scene/ios/forecast";
/** Retarget from the current presentation, keeping the spring velocity on reversal. */
export declare function useGlassTransition(open: boolean, initial: boolean, 
/** `ahead` plans the rest of the transition on iOS (see `GlassScene.glide`). */
draw: (progress: number, ahead?: Ahead<number>) => void, { enabled, onRest, openResponse, openDamping, closeResponse, closeDamping, waitForGlass, movesLayout, }?: {
    enabled?: boolean;
    onRest?: () => void;
    openResponse?: number;
    openDamping?: number;
    closeResponse?: number;
    closeDamping?: number;
    waitForGlass?: React.RefObject<HTMLElement | null>;
    /** Whether `draw` moves any glass element's box, rather than only shapes and clips. */
    movesLayout?: boolean;
}): import("react").RefObject<import("..").Spring>;
