import { useId, useRef, type ComponentPropsWithRef } from "react";
import { captureDrag, useControllable, useIsomorphicLayoutEffect, useMergedRef } from "./hooks";
import { useGlassHaptic } from "./haptics";

export interface GlassWheelPickerProps extends Omit<ComponentPropsWithRef<"div">,
  "defaultValue" | "children" | "role" | "onChange"> {
  options: readonly { value: string; label: string }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  name?: string;
}

/** A single column. Touch and trackpad momentum belong to the browser. */
export function GlassWheelPicker({
  options, value, defaultValue, onValueChange, disabled, name, ref, onKeyDown,
  onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture,
  onScroll, ...props
}: GlassWheelPickerProps) {
  const [selected, select] = useControllable(value, defaultValue ?? options[0]?.value ?? "", onValueChange);
  const index = Math.max(0, options.findIndex(item => item.value === selected));
  const id = useId();
  const feedback = useGlassHaptic();
  const list = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(ref, list);
  const drag = useRef<{ id: number; y: number; top: number; row: number } | null>(null);
  const inactive = disabled || !options.length;
  const pitch = () => list.current?.firstElementChild?.getBoundingClientRect().height || 40;
  const bound = (n: number) => Math.min(options.length - 1, Math.max(0, n));
  const choose = (n: number) => {
    const item = options[bound(n)];
    if (!inactive && item && item.value !== selected) {
      select(item.value);
      feedback?.("selection");
    }
  };
  useIsomorphicLayoutEffect(() => {
    const host = list.current;
    if (!host) return;
    if (inactive) drag.current = null;
    // Do not snap back to each intermediate value during native momentum.
    if (!drag.current && (inactive || Math.round(host.scrollTop / pitch()) !== index))
      host.scrollTop = index * pitch();
  }, [index, inactive, options.length]);
  const finish = (pointer: number, y?: number) => {
    const start = drag.current;
    const host = list.current;
    if (!start || !host || start.id !== pointer) return;
    drag.current = null;
    host.removeAttribute("data-dragging");
    const next = y === undefined ? index : Math.abs(y - start.y) < 3 ? start.row
      : bound(Math.round((start.top + start.y - y) / pitch()));
    host.scrollTop = next * pitch();
    if (y !== undefined) choose(next);
  };
  return <div data-lg-wheel="" data-disabled={inactive || undefined}>
    <div {...props} ref={merged} role="listbox" aria-orientation="vertical"
      aria-activedescendant={options.length ? id + index : undefined}
      aria-disabled={inactive || undefined} tabIndex={inactive ? -1 : props.tabIndex ?? 0}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (inactive || event.defaultPrevented) return;
        const to: Record<string, number> = { ArrowUp:index-1, ArrowDown:index+1,
          PageUp:index-3, PageDown:index+3, Home:0, End:options.length-1 };
        if (!Object.hasOwn(to, event.key)) return;
        event.preventDefault();
        choose(to[event.key]!);
      }}
      onScroll={event => {
        onScroll?.(event);
        if (!drag.current && !inactive) choose(Math.round(event.currentTarget.scrollTop / pitch()));
      }}
      onPointerDown={event => {
        onPointerDown?.(event);
        if (inactive || event.defaultPrevented || event.button !== 0 || drag.current ||
          event.pointerType === "touch" || event.isPrimary === false) return;
        const host = event.currentTarget;
        const row = (event.target as Element).closest<HTMLElement>("[role=option]");
        if (!row) return;
        drag.current = { id:event.pointerId, y:event.clientY, top:host.scrollTop, row:Number(row.dataset.row) };
        host.setAttribute("data-dragging", "");
        captureDrag(host, event.pointerId);
      }}
      onPointerMove={event => {
        onPointerMove?.(event);
        const start = drag.current;
        if (start?.id === event.pointerId) event.currentTarget.scrollTop = start.top + start.y - event.clientY;
      }}
      onPointerUp={event => { onPointerUp?.(event); finish(event.pointerId, event.clientY); }}
      onPointerCancel={event => { onPointerCancel?.(event); finish(event.pointerId); }}
      onLostPointerCapture={event => { onLostPointerCapture?.(event); finish(event.pointerId); }}>
      {options.map((item, i) => <div key={item.value} id={id + i} role="option" data-row={i}
        aria-selected={i === index} onClick={() => choose(i)}>{item.label}</div>)}
    </div>
    {name && <input type="hidden" name={name} disabled={inactive} value={options[index]?.value ?? ""}/>}
  </div>;
}
