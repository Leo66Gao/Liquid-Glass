import type { ReactNode, MouseEventHandler } from "react";
import { type GlassToolbarProps } from "./toolbar";
export interface GlassSplitButtonProps extends Omit<GlassToolbarProps, "orientation" | "onClick"> {
    /** What the main button says. */
    label: string;
    /** Called when the main button is pressed. */
    onAction: MouseEventHandler<HTMLButtonElement>;
    /** What a screen reader calls the arrow. */
    menuLabel: string;
    /** Dims both buttons and ignores input. */
    disabled?: boolean;
    /** The menu's items. */
    children: ReactNode;
}
/** One primary action with a separate menu of alternatives. */
export declare function GlassSplitButton({ label, onAction, menuLabel, children, disabled, ...props }: GlassSplitButtonProps): import("react").JSX.Element;
