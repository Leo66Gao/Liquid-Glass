import { type GlassCalloutProps } from "./callout";
import { GlassDialog, GlassDialogTrigger, GlassDialogClose, GlassDialogTitle } from "./dialog";
export declare const GlassPopover: typeof GlassDialog;
export declare const GlassPopoverTrigger: typeof GlassDialogTrigger;
export declare const GlassPopoverClose: typeof GlassDialogClose;
export declare const GlassPopoverTitle: typeof GlassDialogTitle;
export type { GlassDialogProps as GlassPopoverProps, GlassDialogTriggerProps as GlassPopoverTriggerProps, GlassDialogCloseProps as GlassPopoverCloseProps, GlassDialogTitleProps as GlassPopoverTitleProps, } from "./dialog";
export interface GlassPopoverPopupProps extends Omit<GlassCalloutProps, "pointAt" | "role"> {
    /** Corner radius in pixels. Default: 24 on a Mac, 34 on an iPhone. */
    radius?: number;
    /** Preferred side. Auto uses the roomier vertical side. Default: "auto". */
    side?: "auto" | "top" | "bottom" | "left" | "right";
    /** Alignment along the trigger. Default: "center". */
    align?: "start" | "center" | "end";
    /** Gap between the trigger and the body of the popover, in pixels. */
    offset?: number;
    /** Grow over the trigger and hide it until dismissal. Default: false. */
    replaceTrigger?: boolean;
    /** Show a glass tip pointing to the trigger. Default: true. */
    arrow?: boolean;
    /** Panel width in pixels. Default: 300. */
    width?: number;
    /** Limit the scrollable content height in pixels. */
    maxHeight?: number;
    /** Portal destination. Defaults to the scene root or document body. */
    container?: HTMLElement | null;
    /** Focus the first available control on open. Default: true. */
    autoFocus?: boolean;
    /** Keep expensive contents mounted but hidden between openings. Default: false. */
    keepMounted?: boolean;
}
interface PanelProps extends Omit<GlassPopoverPopupProps, "container"> {
    /** Shift along the trigger, and the room kept from the window's edges, px. */
    inset?: {
        readonly along: number;
        readonly margin: number;
    };
}
export declare function GlassPopoverPopup(props: GlassPopoverPopupProps): import("react").JSX.Element;
/** The popover's panel, over the page. */
export declare function PopoverPanel({ container, ...props }: PanelProps & {
    container?: HTMLElement | null;
}): import("react").ReactPortal | null;
