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
export declare function GlassStepper({ value, defaultValue, onValueChange, min, max, step, disabled, decrementLabel, incrementLabel, ...props }: GlassStepperProps): import("react").JSX.Element;
