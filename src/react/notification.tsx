import { useId, type ReactNode, type ComponentPropsWithRef } from "react";
import { GlassSurface, type GlassSurfaceProps } from "./surface";
import { ActionButton } from "./button";
import { GlassButton } from "./button";
import { useControllable } from "./hooks";

export interface GlassNotificationProps extends Omit<GlassSurfaceProps, "title" | "as"> {
  title: ReactNode;
  icon?: ReactNode;
  action?: { label: string; onClick: () => void };
  onDismiss?: () => void;
  dismissLabel?: string;
}

/** Persistent in-app status. The parent owns removal. Only the message is announced. */
export function GlassNotification({
  title, icon, action, onDismiss, dismissLabel = "Dismiss", children, ...props
}: GlassNotificationProps) {
  return <GlassSurface floating enter adaptive={false} radius={22} {...props} data-lg-notification="">
    {icon && <span aria-hidden="true">{icon}</span>}
    <div role="status" aria-atomic="true">
      <strong>{title}</strong>
      {children}
    </div>
    {action && <ActionButton type="button" onClick={action.onClick}>{action.label}</ActionButton>}
    {onDismiss && <ActionButton type="button" aria-label={dismissLabel} onClick={onDismiss}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
        <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </ActionButton>}
  </GlassSurface>;
}

export interface GlassNotificationStackProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Newest first. Give each item a stable ID for focus and removal. */
  items: readonly (GlassNotificationProps & { id: string })[];
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  moreLabel?: (count: number) => string;
  lessLabel?: string;
}

export function GlassNotificationStack({
  items, expanded, defaultExpanded = false, onExpandedChange,
  moreLabel = count => "Show " + count + " more", lessLabel = "Show less", ...props
}: GlassNotificationStackProps) {
  const [all, show] = useControllable(expanded, defaultExpanded, onExpandedChange);
  const list = useId();
  if (!items.length) return null;
  return <div {...props} data-lg-notifications="">
    <div id={list}>
      {(all ? items : items.slice(0, 1)).map(item =>
        <GlassNotification key={item.id} {...item} />
      )}
    </div>
    {items.length > 1 && <GlassButton type="button" aria-expanded={all} aria-controls={list}
      onClick={() => show(!all)}>{all ? lessLabel : moreLabel(items.length - 1)}</GlassButton>}
  </div>;
}
