import { type ReactElement } from "react";
export interface GlassTooltipProps {
    text: string;
    children: ReactElement<{
        "aria-describedby"?: string;
    }>;
    delay?: number;
    disabled?: boolean;
}
/** Supplementary help for a labelled control. No extra tab stop. */
export declare function GlassTooltip({ text, children, delay, disabled }: GlassTooltipProps): import("react").JSX.Element;
