import { type ReactNode, type ComponentPropsWithRef } from "react";
import { type GlassSurfaceProps } from "./surface";
export interface GlassNotificationProps extends Omit<GlassSurfaceProps, "title" | "as"> {
    /** The first line, in bold. */
    title: ReactNode;
    /** A picture before the text. */
    icon?: ReactNode;
    /** When it came, such as "now". Shown small at the end of the title's line. */
    time?: ReactNode;
    /** A button in it, such as Undo. */
    action?: {
        label: string;
        onClick: () => void;
    };
    /** Lets it be dismissed, and is called once it is gone. */
    onDismiss?: () => void;
    /** What a screen reader calls the close button. Default: "Dismiss". */
    dismissLabel?: string;
}
/** Persistent in-app status. The parent owns removal. Only the message is announced. */
export declare function GlassNotification(props: GlassNotificationProps): import("react").JSX.Element;
export interface GlassNotificationStackProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
    /** Newest first. Give each item a stable ID for focus and removal. */
    items: readonly (GlassNotificationProps & {
        id: string;
    })[];
    /** Whether all of them show, if you keep the state yourself. */
    expanded?: boolean;
    /** Whether all of them show at first. Default: false. */
    defaultExpanded?: boolean;
    /** Called when the stack opens or folds. */
    onExpandedChange?: (expanded: boolean) => void;
    /** The words on the button that opens the stack. Default: "Show 2 more". */
    moreLabel?: (count: number) => string;
    /** The words on the button that folds it. Default: "Show less". */
    lessLabel?: string;
}
export declare function GlassNotificationStack({ items, expanded, defaultExpanded, onExpandedChange, moreLabel, lessLabel, ...props }: GlassNotificationStackProps): import("react").JSX.Element | null;
