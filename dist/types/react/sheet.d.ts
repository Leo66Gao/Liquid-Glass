import { type GlassDialogPopupProps } from "./dialog";
export { GlassDialog as GlassSheet, GlassDialogTrigger as GlassSheetTrigger, GlassDialogTitle as GlassSheetTitle, GlassDialogClose as GlassSheetClose } from "./dialog";
export interface GlassSheetPopupProps extends Omit<GlassDialogPopupProps, "placement"> {
    /** Fractions of available height, from smallest to largest. */
    detents?: readonly number[];
    detent?: number;
    defaultDetent?: number;
    onDetentChange?: (height: number) => void;
    resizeLabel?: string;
}
export declare function sheetStops(values: readonly number[]): number[];
export declare function nearestStop(stops: readonly number[], value: number): number;
/** A resizable modal. Only the handle captures a drag, leaving its contents scrollable. */
export declare function GlassSheetPopup({ detents, detent, defaultDetent, onDetentChange, resizeLabel, width, radius: ownRadius, lowerRadius: ownLower, children, style, ...props }: GlassSheetPopupProps): import("react").JSX.Element;
