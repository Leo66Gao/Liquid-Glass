import { type GlassButtonProps } from "./button";
export interface GlassToggleButtonProps extends Omit<GlassButtonProps, "aria-pressed" | "variant"> {
    pressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
}
/** A glass button that stays on: its glass takes the accent color, as SwiftUI's button toggle does. */
export declare function GlassToggleButton({ pressed, defaultPressed, onPressedChange, onClick, ...props }: GlassToggleButtonProps): import("react").JSX.Element;
