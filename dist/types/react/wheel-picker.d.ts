import { type ComponentPropsWithRef } from "react";
export interface GlassWheelPickerProps extends Omit<ComponentPropsWithRef<"div">, "defaultValue" | "children" | "role" | "onChange"> {
    options: readonly {
        value: string;
        label: string;
    }[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    name?: string;
}
/** A single column. Touch and trackpad momentum belong to the browser. */
export declare function GlassWheelPicker({ options, value, defaultValue, onValueChange, disabled, name, ref, onKeyDown, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, onScroll, ...props }: GlassWheelPickerProps): import("react").JSX.Element;
