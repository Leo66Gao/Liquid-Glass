import { useState } from "react";
import {
  GlassDialog,
  GlassDialogAction,
  GlassDialogDescription,
  GlassDialogPopup,
  GlassDialogTitle,
  GlassDialogTrigger,
  useDialog,
  type GlassDialogActionProps,
  type GlassDialogPopupProps,
} from "./dialog";
import { macLike, useGlassScene, useIsomorphicLayoutEffect } from "./hooks";
import { GlassPopoverPopup } from "./popover";

export const GlassActionSheet = GlassDialog;
export const GlassActionSheetTrigger = GlassDialogTrigger;
export const GlassActionSheetTitle = GlassDialogTitle;
export const GlassActionSheetDescription = GlassDialogDescription;
export type {
  GlassDialogProps as GlassActionSheetProps,
  GlassDialogTriggerProps as GlassActionSheetTriggerProps,
  GlassDialogTitleProps as GlassActionSheetTitleProps,
  GlassDialogDescriptionProps as GlassActionSheetDescriptionProps,
} from "./dialog";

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
export function GlassActionSheetPopup({
  radius,
  width,
  children,
  ...props
}: GlassActionSheetPopupProps) {
  const dialog = useDialog("GlassActionSheetPopup");
  const mac = macLike(useGlassScene());
  const [anchored, setAnchored] = useState(true);
  // Known only once it opens: the trigger may be mounted after this, or not at all.
  useIsomorphicLayoutEffect(() => {
    if (dialog.open) setAnchored(!!dialog.trigger.current);
  }, [dialog.open, dialog.trigger]);
  if (!mac && anchored) {
    const { solid, lowerRadius, backdrop, contained, ...rest } = props;
    return (
      <GlassPopoverPopup
        {...rest}
        data-lg-action-sheet=""
        radius={radius}
        width={width ?? 240}
      >
        {children}
      </GlassPopoverPopup>
    );
  }
  return (
    <GlassDialogPopup
      {...props}
      data-lg-action-sheet=""
      placement="bottom"
      radius={radius ?? 30}
      width={width ?? 380}
    >
      {children}
    </GlassDialogPopup>
  );
}

export interface GlassActionSheetActionProps extends Omit<GlassDialogActionProps, "variant"> {
  /** A cancel row is separated from the other actions. */
  variant?: "secondary" | "primary" | "destructive" | "cancel";
}

export function GlassActionSheetAction({
  variant = "secondary",
  ...props
}: GlassActionSheetActionProps) {
  return (
    <GlassDialogAction
      {...props}
      data-lg-sheet-action={variant}
      variant={variant === "cancel" ? "secondary" : variant}
    />
  );
}
