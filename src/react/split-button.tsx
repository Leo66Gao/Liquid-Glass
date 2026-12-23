import type { ReactNode, MouseEventHandler } from "react";
import { GlassToolbar, GlassToolbarButton, GlassToolbarSeparator, type GlassToolbarProps } from "./toolbar";
import { GlassMenu, GlassMenuTrigger, GlassMenuPopup } from "./menu";
import { desktopPointer, useGlassScene } from "./hooks";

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
  // On a Mac the menu hangs from the arrow, its edge against the bar's; on touch it grows over it.
  const mac = !useGlassScene()?.controllers && desktopPointer();
  return <GlassToolbar aria-label={label} {...props} data-lg-split="">
    <GlassToolbarButton disabled={disabled} onClick={onAction}>{label}</GlassToolbarButton>
    <GlassToolbarSeparator />
    <GlassMenu>
      <GlassMenuTrigger render={<GlassToolbarButton />} aria-label={menuLabel} disabled={disabled}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </GlassMenuTrigger>
      <GlassMenuPopup {...(mac ? { offset: 0, alignOffset: -2 } : { align: "end" as const })} aria-label={menuLabel}>{children}</GlassMenuPopup>
    </GlassMenu>
  </GlassToolbar>;
}
