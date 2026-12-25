import { type ComponentPropsWithRef, type ReactNode } from "react";
export interface GlassNavigationBarProps extends Omit<ComponentPropsWithRef<"div">, "title" | "children"> {
    /** The page's title. */
    title: string;
    /** What sits before the title, such as a back button. */
    leading?: ReactNode;
    /** What sits at the other end, such as an Add button. */
    trailing?: ReactNode;
    /** Show a large title until the page is scrolled. Default: true. */
    largeTitle?: boolean;
    /** How the page ends under the bar: a fade, a line or neither. Default: "soft". */
    scrollEdge?: "soft" | "hard" | "none";
    /** Defaults to the nearest vertical scrolling ancestor or the document. */
    scrollTarget?: HTMLElement | null;
}
/** Place first in the scroll view. The heading scrolls naturally under the sticky actions. */
export declare function GlassNavigationBar({ title, leading, trailing, largeTitle, scrollEdge, scrollTarget, ref, ...props }: GlassNavigationBarProps): import("react").JSX.Element;
