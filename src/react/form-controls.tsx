import { useRef, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import { GlassButton, type GlassButtonProps } from "./button";
import { useGlassHaptic } from "./haptics";
import { useControllable, useFormReset, useIsomorphicLayoutEffect, useMergedRef } from "./hooks";
import { GlassMenu, GlassMenuItem, GlassMenuPopup, GlassMenuTrigger } from "./menu";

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
  /** The label of the button that opens the choices. */
  optionsLabel?: string;
}

/** Type anything, or pick from a glass menu. What is typed completes to the first match. */
export function GlassComboBox({
  options, optionsLabel = "Show choices", value, defaultValue = "", onValueChange, onKeyDown,
  className, style, disabled, readOnly, ref, ...props
}: GlassComboBoxProps) {
  const [text, change] = useControllable(value as string | undefined, String(defaultValue), onValueChange);
  const [open, setOpen] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(field, ref);
  const typed = useRef<number | null>(null);
  useFormReset(field, value === undefined ? () => change(String(defaultValue)) : null);
  const choices = [...new Set(options)];
  // The completion stays selected, so typing on replaces it.
  useIsomorphicLayoutEffect(() => {
    if (typed.current === null) return;
    field.current?.setSelectionRange(typed.current, text.length);
    typed.current = null;
  }, [text]);
  return <span data-lg-combo="" className={className} style={style}>
    <GlassTextField {...props} ref={merged} disabled={disabled} readOnly={readOnly} value={text}
      autoComplete="off" aria-haspopup="menu"
      onChange={event => {
        const next = event.currentTarget.value;
        const { inputType, isComposing } = event.nativeEvent as InputEvent;
        const match = inputType === "insertText" && !isComposing && next.length > text.length - 1 &&
          event.currentTarget.selectionEnd === next.length
          ? choices.find(o => o.length > next.length && o.toLowerCase().startsWith(next.toLowerCase())) : undefined;
        if (match) typed.current = next.length;
        change(match ? next + match.slice(next.length) : next);
      }}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (event.defaultPrevented || readOnly || event.key !== "ArrowDown") return;
        event.preventDefault();
        setOpen(true);
      }} />
    <GlassMenu open={open} onOpenChange={setOpen}>
      <GlassMenuTrigger render={<button type="button" />} aria-label={optionsLabel} disabled={disabled || readOnly || !choices.length}>
        <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="m1.2 1 3.8 4 3.8-4" /></svg>
      </GlassMenuTrigger>
      <GlassMenuPopup align="end" aria-label={optionsLabel}>
        {choices.map(option => <GlassMenuItem key={option} role="menuitemradio" checked={option === text}
          onSelect={() => change(option)}>{option}</GlassMenuItem>)}
      </GlassMenuPopup>
    </GlassMenu>
  </span>;
}

export interface GlassChoiceProps extends Omit<Input, "type" | "children"> {
  children?: ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

export interface GlassCheckboxProps extends GlassChoiceProps {
  /** Some of what it stands for is on. Shows a dash until it is pressed. */
  indeterminate?: boolean;
}

function Choice({ type, children, onChange, onCheckedChange, indeterminate = false, ref, className, style, ...props }: GlassCheckboxProps & {
  type: "checkbox" | "radio";
}) {
  const feedback = useGlassHaptic();
  const input = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(input, ref);
  useIsomorphicLayoutEffect(() => {
    if (type === "checkbox" && input.current) input.current.indeterminate = indeterminate;
  });
  return <label data-lg-choice="" className={className} style={style}>
    <input {...props} ref={merged} type={type} onChange={event => {
      onChange?.(event);
      if (event.defaultPrevented) return;
      onCheckedChange?.(event.currentTarget.checked);
      feedback?.(type === "radio" ? "selection" : "toggle");
    }} />
    {children}
  </label>;
}
export function GlassCheckbox(props: GlassCheckboxProps) {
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

/** A bar from empty to full. Without a `value` it shows that work goes on. */
export function GlassProgress(props: ComponentPropsWithRef<"progress">) {
  return <progress {...props} data-lg-progress="" />;
}
export interface GlassProgressRingProps extends Omit<ComponentPropsWithRef<"svg">, "children"> {
  value: number;
  max?: number;
}
/** Progress as a ring, for a small place. Give it an accessible label. */
export function GlassProgressRing({ value, max = 100, ...props }: GlassProgressRingProps) {
  const share = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const length = 2 * Math.PI * 13.5;
  return <svg role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.max(0, Math.min(max, value))}
    viewBox="0 0 32 32" {...props} data-lg-ring="">
    <circle cx="16" cy="16" r="13.5" />
    <circle cx="16" cy="16" r="13.5" strokeDasharray={length} strokeDashoffset={length * (1 - share)}
      opacity={share > 0 ? undefined : 0} />
  </svg>;
}

/** A level within a range, green while it is good (`low`, `high` and `optimum`). */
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
