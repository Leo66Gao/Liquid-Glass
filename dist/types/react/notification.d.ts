import { type ReactNode, type ComponentPropsWithRef } from "react";
import { type GlassSurfaceProps } from "./surface";
export interface GlassNotificationProps extends Omit<GlassSurfaceProps, "title" | "as"> {
    title: ReactNode;
    icon?: ReactNode;
    /** When it came, such as "now". Shown small at the end of the title's line. */
    time?: ReactNode;
    action?: {
        label: string;
        onClick: () => void;
    };
    onDismiss?: () => void;
    dismissLabel?: string;
}
/** Persistent in-app status. The parent owns removal. Only the message is announced. */
export declare function GlassNotification({ title, icon, time, action, onDismiss, dismissLabel, children, ref, ...props }: GlassNotificationProps): import("react").JSX.Element;
export interface GlassNotificationStackProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
    /** Newest first. Give each item a stable ID for focus and removal. */
    items: readonly (GlassNotificationProps & {
        id: string;
    })[];
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    moreLabel?: (count: number) => string;
    lessLabel?: string;
}
export declare function GlassNotificationStack({ items, expanded, defaultExpanded, onExpandedChange, moreLabel, lessLabel, ...props }: GlassNotificationStackProps): import("react").JSX.Element | null;
