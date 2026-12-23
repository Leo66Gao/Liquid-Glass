import { useEffect, useRef, type ComponentPropsWithRef } from "react";
import { useGlassHaptic } from "./haptics";
import { useControllable } from "./hooks";
import { GlassSurface, type GlassSurfaceProps } from "./surface";

interface StepArrowsProps extends Omit<ComponentPropsWithRef<"span">, "children"> {
  up: string;
  down: string;
  noUp?: boolean;
  noDown?: boolean;
  onStep: (direction: number, large: boolean) => void;
}

/** Holding an arrow repeats it, as on the Mac. */
export function StepArrows({ up, down, noUp, noDown, onStep, ...props }: StepArrowsProps) {
  const step = useRef(onStep);
  step.current = onStep;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const held = useRef(false);
  const stop = () => clearTimeout(timer.current);
  useEffect(() => stop, []);
  return (
    <span {...props} data-lg-arrows="">
      {[1, -1].map((direction) => (
        <button key={direction} type="button" tabIndex={-1} aria-label={direction > 0 ? up : down}
          disabled={direction > 0 ? noUp : noDown}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            held.current = false;
            const large = event.shiftKey;
            const repeat = () => {
              held.current = true;
              step.current(direction, large);
              timer.current = setTimeout(repeat, 75);
            };
            timer.current = setTimeout(repeat, 400);
          }}
          onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
          onClick={(event) => {
            stop();
            if (!held.current) step.current(direction, event.shiftKey);
            held.current = false;
          }}>
          <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
            <path d={direction > 0 ? "m1.2 5 3.800-4 3.800 4" : "m1.200 1 3.800 4 3.800-4"} />
          </svg>
        </button>
      ))}
    </span>
  );
}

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
  /** "buttons": minus and plus on glass, as on iPhone. "arrows": the small pair beside a field, as on the Mac. */
  presentation?: "buttons" | "arrows";
}

export function GlassStepper({
  value, defaultValue, onValueChange, min = 0, max = 100, step = 1, disabled,
  decrementLabel = "Decrease", incrementLabel = "Increase", presentation = "buttons", ...props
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
  if (presentation === "arrows") {
    const { className, style, id } = props;
    return (
      <StepArrows className={className} style={style} id={id} role="group" aria-label={props["aria-label"]}
        up={incrementLabel} down={decrementLabel} noUp={disabled || shown >= max} noDown={disabled || shown <= min}
        onStep={move} />
    );
  }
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
