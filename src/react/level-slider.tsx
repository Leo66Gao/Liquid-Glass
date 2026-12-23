import type { ComponentPropsWithRef, ReactNode, CSSProperties } from "react";
import { useControllable } from "./hooks";

export interface GlassLevelSliderProps extends Omit<ComponentPropsWithRef<"input">,
  "children" | "type" | "min" | "max" | "value" | "defaultValue" | "step" | "size"> {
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
export function GlassLevelSlider({
  orientation = "horizontal", min = 0, max = 100, step = 1, value, defaultValue = min,
  icon, onChange, onValueChange, disabled, ...input
}: GlassLevelSliderProps) {
  const [level, setLevel] = useControllable(value, defaultValue, onValueChange);
  const snapped = step === "any" || step <= 0 ? level
    : min + Math.min(Math.round((level - min) / step), Math.floor((max - min) / step + 1e-10)) * step;
  const fraction = max > min ? Math.max(0, Math.min(1, (snapped - min) / (max - min))) : 0;
  return <span data-lg-level={orientation} data-disabled={disabled || undefined}
    style={{ "--lg-fill": fraction * 100 + "%" } as CSSProperties}>
    <input {...input} type="range" min={min} max={max} step={step} disabled={disabled}
      aria-orientation={orientation} value={level} onChange={event => {
        onChange?.(event);
        setLevel(event.currentTarget.valueAsNumber);
      }}/>
    {icon != null && <span aria-hidden="true">{icon}</span>}
  </span>;
}
