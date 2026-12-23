import { GlassDialog, GlassDialogDescription, GlassDialogTitle, GlassDialogTrigger, type GlassDialogActionProps, type GlassDialogPopupProps } from "./dialog";
export declare const GlassActionSheet: typeof GlassDialog;
export declare const GlassActionSheetTrigger: typeof GlassDialogTrigger;
export declare const GlassActionSheetTitle: typeof GlassDialogTitle;
export declare const GlassActionSheetDescription: typeof GlassDialogDescription;
export type { GlassDialogProps as GlassActionSheetProps, GlassDialogTriggerProps as GlassActionSheetTriggerProps, GlassDialogTitleProps as GlassActionSheetTitleProps, GlassDialogDescriptionProps as GlassActionSheetDescriptionProps, } from "./dialog";
export interface GlassActionSheetPopupProps extends Omit<GlassDialogPopupProps, "placement"> {
    /** Corner radius in pixels. Default: 30, or 34 by its button on an iPhone. */
    radius?: number;
    /** Width in pixels, limited by the available space. Default: 380, or 240 by its button. */
    width?: number;
}
/**
 * Actions to choose from. On an iPhone, as Apple's there: a popover from its button without the
 * cancel row, as a press outside cancels. Elsewhere, or without a trigger, a panel along the
 * bottom.
 */
export declare function GlassActionSheetPopup({ radius, width, children, ...props }: GlassActionSheetPopupProps): import("react").JSX.Element;
export interface GlassActionSheetActionProps extends Omit<GlassDialogActionProps, "variant"> {
    /** A cancel row is separated from the other actions. */
    variant?: "secondary" | "primary" | "destructive" | "cancel";
}
export declare function GlassActionSheetAction({ variant, ...props }: GlassActionSheetActionProps): import("react").JSX.Element;
