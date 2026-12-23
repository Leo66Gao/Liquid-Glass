import type { Rect } from "../protocol";
/** Split overlapping pill margins at the visible column boundary, also in RTL.
 * During capture the first and last columns extend beyond the bar. */
export declare function tabAt(slots: readonly Rect[], x: number): number;
