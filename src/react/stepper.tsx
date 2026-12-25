import { useGlassHaptic } from "./haptics";
import { macLike, useControllable, useGlassScene } from "./hooks";
import { GlassSurface, type GlassSurfaceProps } from "./surface";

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
  const scene = useGlassScene();
  const flat = !macLike(scene) && props.material === undefined && props.tint === undefined;
  const shown = clamp(current);
  const stride = Number.isFinite(step) && step > 0 ? step : 1;
  const move = (delta: number, shift: boolean) => {
    if (!disabled) change(clamp(Number((shown + stride * delta * (shift ? 10 : 1)).toPrecision(15))));
  };
  const buttons = [-1, 1].map(delta => (
        <button key={delta} type="button" aria-label={delta < 0 ? decrementLabel : incrementLabel}
          disabled={disabled || (delta < 0 ? shown <= min : shown >= max)}
          onClick={event => move(delta, event.shiftKey)}
          onKeyDown={event => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            move(event.key === "ArrowUp" ? 1 : -1, event.shiftKey);
          }}>
          <svg viewBox="0 0 14 14" width="14" height="14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
            <path d={delta < 0 ? "M1.4 7h11.2" : "M.95 7h12.1M7 .95v12.1"} />
          </svg>
        </button>
  ));
  if (flat) {
    const { material, tint, radius, smoothing, labelsInGlass, bleed, floating, appearance, adaptive, specular, enter, render, ...rest } = props;
    return <div role="group" {...rest} data-lg-stepper="flat">{buttons}</div>;
  }
  return (
    <GlassSurface radius="capsule" adaptive={false} role="group" {...props} data-lg-stepper="">
      {buttons}
    </GlassSurface>
  );
}
