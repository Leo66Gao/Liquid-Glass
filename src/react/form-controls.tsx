import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { GlassButton, type GlassButtonProps } from "./button";
import { useGlassHaptic } from "./haptics";
import { useControllable } from "./hooks";

type Input = ComponentPropsWithRef<"input">;
export interface GlassTextFieldProps extends Omit<Input, "children" | "type"> {
  type?: "text" | "url" | "email" | "tel" | "password" | "number";
  onValueChange?: (text: string) => void;
}

/** A plain editable field for a panel. Native input semantics and form reset are preserved. */
export function GlassTextField({ type = "text", onChange, onValueChange, ...props }: GlassTextFieldProps) {
  return <input {...props} type={type} data-lg-text="" onChange={event => {
    onChange?.(event);
    if (!event.defaultPrevented) onValueChange?.(event.currentTarget.value);
  }} />;
}

export interface GlassComboBoxProps extends Omit<GlassTextFieldProps, "list" | "type"> {
  options: readonly string[];
}
export function GlassComboBox({ options, ...props }: GlassComboBoxProps) {
  const id = useId();
  return <>
    <GlassTextField {...props} list={id} />
    <datalist id={id}>{[...new Set(options)].map(value => <option key={value} value={value} />)}</datalist>
  </>;
}

export interface GlassChoiceProps extends Omit<Input, "type" | "children"> {
  children?: ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

function Choice({ type, children, onChange, onCheckedChange, ...props }: GlassChoiceProps & {
  type: "checkbox" | "radio";
}) {
  const feedback = useGlassHaptic();
  return <label data-lg-choice="">
    <input {...props} type={type} onChange={event => {
      onChange?.(event);
      if (event.defaultPrevented) return;
      onCheckedChange?.(event.currentTarget.checked);
      feedback?.(type === "radio" ? "selection" : "toggle");
    }} />
    {children}
  </label>;
}
export function GlassCheckbox(props: GlassChoiceProps) {
  return <Choice {...props} type="checkbox" />;
}
export function GlassRadio(props: GlassChoiceProps) {
  return <Choice {...props} type="radio" />;
}

export interface GlassToggleButtonProps extends Omit<GlassButtonProps, "aria-pressed"> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}
export function GlassToggleButton({
  pressed, defaultPressed = false, onPressedChange, onClick, ...props
}: GlassToggleButtonProps) {
  const feedback = useGlassHaptic();
  const [active, set] = useControllable(pressed, defaultPressed, onPressedChange);
  return <GlassButton {...props} data-lg-toggle="" aria-pressed={active} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    set(!active);
    feedback?.("toggle");
  }} />;
}

export function GlassProgress(props: ComponentPropsWithRef<"progress">) {
  return <progress {...props} data-lg-progress="" />;
}
export function GlassGauge(props: ComponentPropsWithRef<"meter">) {
  return <meter {...props} data-lg-gauge="" />;
}
export function GlassActivityIndicator(props: Omit<ComponentPropsWithRef<"span">, "children">) {
  return <span role="status" aria-label="Loading" {...props} data-lg-activity="">
    <svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">
      {[62, 93, 115, 106, 97, 88, 79, 70].map((gray, i) =>
        <path key={i} d="M23 16h6" transform={`rotate(${i * 45} 16 16)`}
          stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity={1 - gray / 128} />
      )}
    </svg>
  </span>;
}
