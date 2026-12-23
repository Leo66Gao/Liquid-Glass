import { type GlassSurfaceProps } from "./surface";
export interface GlassStepperProps extends Omit<GlassSurfaceProps, "as" | "defaultValue" | "children"> {
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    decrementLabel?: string;
    incrementLabel?: string;
}
/**
 * Minus and plus. On an iPhone it is Apple's there: plain, not glass. Give it a `material` or a
 * `tint` for glass.
 */
export declare function GlassStepper({ value, defaultValue, onValueChange, min, max, step, disabled, decrementLabel, incrementLabel, ...props }: GlassStepperProps): import("react").JSX.Element;
