import { type ComponentPropsWithRef, type ReactNode } from "react";
import { type GlassButtonProps } from "./button";
type Input = ComponentPropsWithRef<"input">;
export interface GlassTextFieldProps extends Omit<Input, "children" | "type"> {
    type?: "text" | "url" | "email" | "tel" | "password" | "number";
    onValueChange?: (text: string) => void;
}
/** A plain editable field for a panel. Native input semantics and form reset are preserved. */
export declare function GlassTextField({ type, onChange, onValueChange, ...props }: GlassTextFieldProps): import("react").JSX.Element;
export interface GlassComboBoxProps extends Omit<GlassTextFieldProps, "list" | "type"> {
    options: readonly string[];
}
export declare function GlassComboBox({ options, ...props }: GlassComboBoxProps): import("react").JSX.Element;
export interface GlassChoiceProps extends Omit<Input, "type" | "children"> {
    children?: ReactNode;
    onCheckedChange?: (checked: boolean) => void;
}
export declare function GlassCheckbox(props: GlassChoiceProps): import("react").JSX.Element;
export declare function GlassRadio(props: GlassChoiceProps): import("react").JSX.Element;
export interface GlassToggleButtonProps extends Omit<GlassButtonProps, "aria-pressed"> {
    pressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
}
export declare function GlassToggleButton({ pressed, defaultPressed, onPressedChange, onClick, ...props }: GlassToggleButtonProps): import("react").JSX.Element;
export declare function GlassProgress(props: ComponentPropsWithRef<"progress">): import("react").JSX.Element;
export declare function GlassGauge(props: ComponentPropsWithRef<"meter">): import("react").JSX.Element;
export declare function GlassActivityIndicator(props: Omit<ComponentPropsWithRef<"span">, "children">): import("react").JSX.Element;
export {};
