import type { KeyboardEvent } from "react";
/** What a segmented control or tab bar tells its items. */
export interface SegmentedState {
    readonly value: string | null;
    readonly kind: "tabs" | "radio";
    readonly disabled: boolean;
    readonly select: (value: string) => void;
    /** True (once) right after a pointer gesture chose a segment: the click that follows is ignored. */
    readonly consumeClick: () => boolean;
}
export declare const SegmentedContext: import("react").Context<SegmentedState | null>;
export declare const segmentSelector = "[data-lg-segment]";
/** Arrows, Home and End move the focus and the selection. */
export declare function moveSegmentFocus(event: KeyboardEvent<HTMLDivElement>, bar: HTMLElement | null, choose: (value: string) => void): void;
