import { useRef, useState, type ReactNode, type PointerEvent } from "react";
import { captureDrag, useControllable, useIsomorphicLayoutEffect } from "./hooks";
import { GlassSurface, type GlassSurfaceProps } from "./surface";

export interface GlassSidebarItem {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  href?: string;
  disabled?: boolean;
}

export interface GlassSidebarProps extends Omit<GlassSurfaceProps<"nav">, "as" | "defaultValue" | "children"> {
  /** The rows. Each has a `value` and a `label`, and may have an `icon`, an `href` and `disabled`. */
  items: readonly GlassSidebarItem[];
  /** What stays above the rows while they scroll. */
  header?: ReactNode;
  /** What stays below the rows while they scroll. */
  footer?: ReactNode;
  /** The current row, if you keep it yourself. */
  value?: string;
  /** The current row at first. */
  defaultValue?: string;
  /** Called with the row that was picked. */
  onValueChange?: (value: string) => void;
}

export function GlassSidebar({
  items, header, footer, value, defaultValue, onValueChange, ...props
}: GlassSidebarProps) {
  const [current, select] = useControllable(value, defaultValue ?? "", onValueChange);
  const listRef = useRef<HTMLDivElement>(null);
  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      list.style.touchAction = list.scrollHeight > list.clientHeight ? "pan-y" : "none";
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(list);
    for (const row of list.children) observer.observe(row);
    return () => observer.disconnect();
  }, [items]);
  const drag = useRef<number | null>(null);
  const [preview, highlight] = useState<string | null>(null);
  const nearest = (event: PointerEvent<HTMLDivElement>) => {
    const rows = event.currentTarget.querySelectorAll<HTMLElement>(":scope > :is(a,button)");
    let best = Infinity;
    let target: GlassSidebarItem | undefined;
    rows.forEach((row, i) => {
      const r = row.getBoundingClientRect();
      const distance = Math.max(r.top - event.clientY, event.clientY - r.bottom);
      if (distance < best) {
        best = distance;
        target = items[i];
      }
    });
    return target && !target.disabled && target.href == null ? target.value : null;
  };
  const finish = (event: PointerEvent<HTMLDivElement>, commit = false) => {
    if (drag.current !== event.pointerId) return;
    drag.current = null;
    highlight(null);
    const value = commit ? nearest(event) : null;
    if (value !== null) select(value);
  };
  return (
    <GlassSurface as="nav" radius={24} floating="sidebar" adaptive={false} {...props} data-lg-sidebar="">
      {header}
      <div ref={listRef} data-lg-sidebar-list=""
        onPointerDown={event => {
          const list = event.currentTarget;
          if (drag.current !== null || event.button !== 0 || event.isPrimary === false ||
              !(event.target as Element).closest("button:enabled")) return;
          // A tall sidebar must still scroll by touch. Links retain native navigation.
          if (event.pointerType === "touch" && list.scrollHeight > list.clientHeight) return;
          drag.current = event.pointerId;
          captureDrag(list, event.pointerId);
          highlight(nearest(event));
        }}
        onPointerMove={event => {
          if (event.pointerId === drag.current) highlight(nearest(event));
        }}
        onPointerUp={event => finish(event, true)}
        onPointerCancel={event => finish(event)}
        onLostPointerCapture={event => finish(event)}
        onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        const rows = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(":scope > :is(a,button:enabled)"));
        const i = rows.indexOf(event.target as HTMLElement);
        if (i < 0) return;
        const keys: Record<string, number> = {
          ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: rows.length - 1,
        };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        rows[keys[event.key]]?.focus();
      }}>
        {items.map(item => {
          const content = <>{item.icon && <span aria-hidden="true">{item.icon}</span>}{item.label}</>;
          const row = {
            "data-lg-preview": preview === item.value || undefined,
            "aria-current": current === item.value ? "page" as const : undefined,
            onClick: () => select(item.value),
          };
          return item.href != null && !item.disabled
            ? <a {...row} key={item.value} href={item.href}>{content}</a>
            : <button {...row} key={item.value} type="button" disabled={item.disabled}>{content}</button>;
        })}
      </div>
      {footer}
    </GlassSurface>
  );
}
