import type { Shape } from "../protocol";
import type { GlidePlan } from "../scene/ios/glide";
import type { GlassScene } from "../scene/scene";
type Size = {
    width: number;
    height: number;
};
export declare function useThumbStage(scene: GlassScene | null, initial: Size): {
    fixed: boolean;
    knob: HTMLElement | null;
    setKnob: import("react").Dispatch<import("react").SetStateAction<HTMLElement | null>>;
    size: Size;
    setSize: import("react").Dispatch<import("react").SetStateAction<Size>>;
};
/** The CSS that puts the fading face where the lens is. */
export declare function thumbTransform(size: Size, shapes: readonly Shape[], travel: number): string;
/** Place the lens in the fixed canvas and fit the fading face to the same rect. */
export declare function placeThumb(scene: GlassScene, knob: HTMLElement, size: Size, shapes: Shape[], base: number, travel: number, plan?: GlidePlan): Shape[];
/** Same end easing as the CSS clamp on the fill, expressed in unscaled track pixels. */
export declare function sliderFill(travel: number, half: number, fraction: number): number;
export {};
