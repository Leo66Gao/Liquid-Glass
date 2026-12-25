import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind } from "../protocol";
export interface GlassSliderProps extends Omit<ComponentPropsWithRef<"div">, "onChange" | "defaultValue" | "role" | "children"> {
    /** The value, if you keep it yourself. */
    value?: number;
    /** The value it starts at. */
    defaultValue?: number;
    /** Every change, while dragging too. */
    onValueChange?: (value: number) => void;
    /** Once a drag or key press is done. */
    onValueCommit?: (value: number) => void;
    /** Default: 0. */
    min?: number;
    /** Default: 100. Between two steps, the slider ends at the one before, as Apple's does. */
    max?: number;
    /** Default: 1, or 0 where the range is 1 or less. 0 for continuous. The thumb glides between fine steps and snaps to coarse ones or `ticks`. */
    step?: number;
    /** Drag weight from 0 (direct) to 2 (heaviest). Default: 0 for direct mouse and touch tracking. */
    weight?: number;
    /** Show a dot at every step (with a `step` above 0 and at most 40 of them). Default: false. */
    ticks?: boolean;
    /** Dims it and ignores input. Default: false. */
    disabled?: boolean;
    /** Submit in forms under this name. */
    name?: string;
    /** Text read out for a value instead of the number. */
    getValueText?: (value: number) => string;
    /** The thumb's lens material. Default: "clear". */
    material?: MaterialKind;
    /**
     * The filled part of the track, any CSS color. Default: system blue (`--lg-slider-fill`).
     * The thumb stays clear glass.
     */
    tint?: string | null;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** Highlights on the lens that follow the pointer (or device tilt). Default: the scene's. */
    specular?: boolean;
}
/**
 * A horizontal slider whose thumb follows the finger and lifts into a glass lens while held.
 * The thumb is the focusable `role="slider"`: arrows step, Page Up/Down step by a tenth of the
 * range, Home and End go to the ends.
 */
export declare function GlassSlider({ value: valueProp, defaultValue, onValueChange, onValueCommit, min, max: limit, step, weight, ticks, disabled, name, getValueText, material, tint, appearance, specular, ref, style, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, "aria-describedby": ariaDescribedby, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, ...props }: GlassSliderProps): import("react").JSX.Element;
