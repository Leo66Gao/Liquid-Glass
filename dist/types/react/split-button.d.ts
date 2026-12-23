import type { ReactNode, MouseEventHandler } from "react";
import { type GlassToolbarProps } from "./toolbar";
export interface GlassSplitButtonProps extends Omit<GlassToolbarProps, "orientation" | "onClick"> {
    label: string;
    onAction: MouseEventHandler<HTMLButtonElement>;
    menuLabel: string;
    disabled?: boolean;
    children: ReactNode;
}
/** One primary action with a separate menu of alternatives. */
export declare function GlassSplitButton({ label, onAction, menuLabel, children, disabled, ...props }: GlassSplitButtonProps): import("react").JSX.Element;
