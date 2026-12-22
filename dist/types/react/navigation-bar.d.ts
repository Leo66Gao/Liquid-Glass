import { type ComponentPropsWithRef, type ReactNode } from "react";
export interface GlassNavigationBarProps extends Omit<ComponentPropsWithRef<"div">, "title" | "children"> {
    title: string;
    leading?: ReactNode;
    trailing?: ReactNode;
    largeTitle?: boolean;
    scrollEdge?: "soft" | "hard" | "none";
    /** Defaults to the nearest vertical scrolling ancestor or the document. */
    scrollTarget?: HTMLElement | null;
}
/** Place first in the scroll view. The heading scrolls naturally under the sticky actions. */
export declare function GlassNavigationBar({ title, leading, trailing, largeTitle, scrollEdge, scrollTarget, ref, ...props }: GlassNavigationBarProps): import("react").JSX.Element;
