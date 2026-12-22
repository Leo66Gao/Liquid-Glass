import type { ComponentPropsWithRef } from "react";
import { useGlassHaptic } from "./haptics";

export interface GlassDatePickerProps extends Omit<ComponentPropsWithRef<"input">,
  "type" | "value" | "defaultValue" | "children" | "size"> {
  type?: "date" | "time" | "datetime-local";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/** A compact native field for glass panels. Preserve browser calendar, locale and validation. */
export function GlassDatePicker({
  type = "date", onChange, onValueChange, ...props
}: GlassDatePickerProps) {
  const feedback = useGlassHaptic();
  return <input {...props} type={type} data-lg-date="" onChange={event => {
    onChange?.(event);
    if (event.defaultPrevented) return;
    onValueChange?.(event.currentTarget.value);
    feedback?.("selection");
  }} />;
}
