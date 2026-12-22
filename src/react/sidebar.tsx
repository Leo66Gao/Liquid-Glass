import type { ReactNode } from "react";
import { useControllable } from "./hooks";
import { GlassSurface, type GlassSurfaceProps } from "./surface";

export interface GlassSidebarItem {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  href?: string;
  disabled?: boolean;
}

export interface GlassSidebarProps extends Omit<GlassSurfaceProps<"nav">, "as" | "defaultValue" | "children"> {
  items: readonly GlassSidebarItem[];
  header?: ReactNode;
  footer?: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export function GlassSidebar({
  items, header, footer, value, defaultValue, onValueChange, ...props
}: GlassSidebarProps) {
  const [current, select] = useControllable(value, defaultValue ?? "", onValueChange);
  return (
    <GlassSurface as="nav" radius={24} floating adaptive={false} {...props} data-lg-sidebar="">
      {header}
      <div data-lg-sidebar-list="" onKeyDown={event => {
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
