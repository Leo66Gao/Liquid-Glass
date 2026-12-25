import { type GlassSurfaceProps } from "./surface";
export interface GlassStepperProps extends Omit<GlassSurfaceProps, "as" | "defaultValue" | "children"> {
    /** The value, if you keep it yourself. */
    value?: number;
    /** The value it starts at. */
    defaultValue?: number;
    /** Called with the new value on each step. */
    onValueChange?: (value: number) => void;
    /** Default: 0. */
    min?: number;
    /** Default: 100. */
    max?: number;
    /** How far one press goes. Default: 1. */
    step?: number;
    /** Dims it and ignores input. */
    disabled?: boolean;
    /** What a screen reader calls the minus. Default: "Decrease". */
    decrementLabel?: string;
    /** What a screen reader calls the plus. Default: "Increase". */
    incrementLabel?: string;
}
/**
 * Minus and plus. On an iPhone it is Apple's there: plain, not glass. Give it a `material` or a
 * `tint` for glass.
 */
export declare function GlassStepper({ value, defaultValue, onValueChange, min, max, step, disabled, decrementLabel, incrementLabel, ...props }: GlassStepperProps): import("react").JSX.Element;
