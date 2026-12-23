import { GlassButton, type GlassButtonProps } from "./button";
import { useGlassHaptic } from "./haptics";
import { useControllable } from "./hooks";

export interface GlassToggleButtonProps extends Omit<GlassButtonProps, "aria-pressed" | "variant"> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

/** A glass button that stays on: its glass takes the accent color, as SwiftUI's button toggle does. */
export function GlassToggleButton({
  pressed, defaultPressed = false, onPressedChange, onClick, ...props
}: GlassToggleButtonProps) {
  const feedback = useGlassHaptic();
  const [active, set] = useControllable(pressed, defaultPressed, onPressedChange);
  return <GlassButton {...props} variant={active ? "prominent" : "plain"} aria-pressed={active} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    set(!active);
    feedback?.("toggle");
  }} />;
}
