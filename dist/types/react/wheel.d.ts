import type { CSSProperties } from "react";
export interface WheelProps {
    label: string;
    count: number;
    /** The chosen row, from 0. */
    value: number;
    onValueChange: (value: number) => void;
    text: (index: number) => string;
    /** The list goes round (hours, minutes). */
    round?: boolean;
    /** Radius of the cylinder the rows sit on, px. */
    radius: number;
    style?: CSSProperties;
}
/**
 * One column of a picker wheel. The browser scrolls it, with its own momentum; each row is then
 * moved from the flat list onto a cylinder, and the wheel comes to rest on a row. (Shape measured on iOS 27.3.)
 */
export declare function Wheel({ label, count, value, onValueChange, text, round, radius, style }: WheelProps): import("react").JSX.Element;
