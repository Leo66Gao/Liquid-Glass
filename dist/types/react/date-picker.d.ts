import type { ComponentPropsWithRef } from "react";
export interface GlassDatePickerProps extends Omit<ComponentPropsWithRef<"input">, "type" | "value" | "defaultValue" | "children" | "size"> {
    type?: "date" | "time" | "datetime-local";
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
}
/** A compact native field for glass panels. Preserve browser calendar, locale and validation. */
export declare function GlassDatePicker({ type, onChange, onValueChange, ...props }: GlassDatePickerProps): import("react").JSX.Element;
