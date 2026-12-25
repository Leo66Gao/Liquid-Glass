import { type GlassButtonProps } from "./button";
export interface GlassToggleButtonProps extends Omit<GlassButtonProps, "aria-pressed" | "variant"> {
    /** Whether it is on, if you keep the state yourself. */
    pressed?: boolean;
    /** Whether it starts on. Default: false. */
    defaultPressed?: boolean;
    /** Called when it is turned on or off. */
    onPressedChange?: (pressed: boolean) => void;
}
/** A glass button that stays on: its glass takes the accent color, as SwiftUI's button toggle does. */
export declare function GlassToggleButton({ pressed, defaultPressed, onPressedChange, onClick, ...props }: GlassToggleButtonProps): import("react").JSX.Element;
