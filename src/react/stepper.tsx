import { useGlassHaptic } from "./haptics";
import { useControllable } from "./hooks";
import { GlassSurface, type GlassSurfaceProps } from "./surface";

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

export function GlassStepper({
  value, defaultValue, onValueChange, min = 0, max = 100, step = 1, disabled,
  decrementLabel = "Decrease", incrementLabel = "Increase", ...props
}: GlassStepperProps) {
  const clamp = (n: number) => Math.max(min, Math.min(max, n));
  const feedback = useGlassHaptic();
  const [current, change] = useControllable(value, clamp(defaultValue ?? min), next => {
    onValueChange?.(next);
    feedback?.("detent");
  });
  const shown = clamp(current);
  const stride = Number.isFinite(step) && step > 0 ? step : 1;
  const move = (delta: number, shift: boolean) => {
    if (!disabled) change(clamp(Number((shown + stride * delta * (shift ? 10 : 1)).toPrecision(15))));
  };
  return (
    <GlassSurface radius="capsule" adaptive={false} role="group" {...props} data-lg-stepper="">
      {[-1, 1].map(delta => (
        <button key={delta} type="button" aria-label={delta < 0 ? decrementLabel : incrementLabel}
          disabled={disabled || (delta < 0 ? shown <= min : shown >= max)}
          onClick={event => move(delta, event.shiftKey)}
          onKeyDown={event => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            move(event.key === "ArrowUp" ? 1 : -1, event.shiftKey);
          }}>
          {delta < 0 ? "−" : "+"}
        </button>
      ))}
    </GlassSurface>
  );
}
