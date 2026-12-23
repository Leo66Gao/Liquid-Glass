import type { ReactNode, MouseEventHandler } from "react";
import { GlassToolbar, GlassToolbarButton, GlassToolbarSeparator, type GlassToolbarProps } from "./toolbar";
import { GlassMenu, GlassMenuTrigger, GlassMenuPopup } from "./menu";

export interface GlassSplitButtonProps extends Omit<GlassToolbarProps, "orientation" | "onClick"> {
  label: string;
  onAction: MouseEventHandler<HTMLButtonElement>;
  menuLabel: string;
  disabled?: boolean;
  children: ReactNode;
}

/** One primary action with a separate menu of alternatives. */
export function GlassSplitButton({
  label, onAction, menuLabel, children, disabled, ...props
}: GlassSplitButtonProps) {
  return <GlassToolbar aria-label={label} {...props} data-lg-split="">
    <GlassToolbarButton disabled={disabled} onClick={onAction}>{label}</GlassToolbarButton>
    <GlassToolbarSeparator />
    <GlassMenu>
      <GlassMenuTrigger render={<GlassToolbarButton />} aria-label={menuLabel} disabled={disabled}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </GlassMenuTrigger>
      <GlassMenuPopup align="end" aria-label={menuLabel}>{children}</GlassMenuPopup>
    </GlassMenu>
  </GlassToolbar>;
}
