import type { ComponentPropsWithRef, ReactNode } from "react";
export interface GlassLevelSliderProps extends Omit<ComponentPropsWithRef<"input">, "children" | "type" | "min" | "max" | "value" | "defaultValue" | "step" | "size"> {
    orientation?: "horizontal" | "vertical";
    min?: number;
    max?: number;
    step?: number | "any";
    value?: number;
    defaultValue?: number;
    onValueChange?: (n: number) => void;
    icon?: ReactNode;
}
/** A filled level track with native range semantics. Vertical levels increase upward. */
export declare function GlassLevelSlider({ orientation, min, max, step, value, defaultValue, icon, onChange, onValueChange, disabled, ...input }: GlassLevelSliderProps): import("react").JSX.Element;
