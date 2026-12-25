import { type ReactNode } from "react";
import { type GlassSurfaceProps } from "./surface";
export interface GlassSidebarItem {
    value: string;
    label: ReactNode;
    icon?: ReactNode;
    href?: string;
    disabled?: boolean;
}
export interface GlassSidebarProps extends Omit<GlassSurfaceProps<"nav">, "as" | "defaultValue" | "children"> {
    /** The rows. Each has a `value` and a `label`, and may have an `icon`, an `href` and `disabled`. */
    items: readonly GlassSidebarItem[];
    /** What stays above the rows while they scroll. */
    header?: ReactNode;
    /** What stays below the rows while they scroll. */
    footer?: ReactNode;
    /** The current row, if you keep it yourself. */
    value?: string;
    /** The current row at first. */
    defaultValue?: string;
    /** Called with the row that was picked. */
    onValueChange?: (value: string) => void;
}
export declare function GlassSidebar({ items, header, footer, value, defaultValue, onValueChange, ...props }: GlassSidebarProps): import("react").JSX.Element;
