import type { GlassSegmentedProps } from "./segmented";
/**
 * The iPhone's segmented control: a solid pill on a plain track. Only while it is touched does the
 * pill turn into a clear lens, larger than the track, that the finger drags between segments.
 * (Filmed on iOS 27.3: the lens is 24 px longer and 16 px taller than the pill.)
 */
export declare function TouchSegmented({ value, onValueChange, kind, disabled, appearance, name, ref, children, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, onKeyDown, ...props }: Omit<GlassSegmentedProps, "defaultValue"> & {
    value: string | null;
}): import("react").JSX.Element;
