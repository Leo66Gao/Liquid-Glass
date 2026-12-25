import { type GlassDialogPopupProps } from "./dialog";
export { GlassDialog as GlassSheet, GlassDialogTrigger as GlassSheetTrigger, GlassDialogTitle as GlassSheetTitle, GlassDialogClose as GlassSheetClose } from "./dialog";
export interface GlassSheetPopupProps extends Omit<GlassDialogPopupProps, "placement"> {
    /** Fractions of available height, from smallest to largest. */
    detents?: readonly number[];
    /** The height it is at, one of `detents`, if you keep it yourself. */
    detent?: number;
    /** The height it opens at, one of `detents`. */
    defaultDetent?: number;
    /** Called with the height it was dragged to. */
    onDetentChange?: (height: number) => void;
    /** What a screen reader calls the handle. Default: "Sheet height". */
    resizeLabel?: string;
}
export declare function sheetStops(values: readonly number[]): number[];
export declare function nearestStop(stops: readonly number[], value: number): number;
/** A resizable modal. Only the handle captures a drag, leaving its contents scrollable. */
export declare function GlassSheetPopup({ detents, detent, defaultDetent, onDetentChange, resizeLabel, width, radius: ownRadius, lowerRadius: ownLower, children, style, ...props }: GlassSheetPopupProps): import("react").JSX.Element;
