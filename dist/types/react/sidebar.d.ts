import type { ReactNode } from "react";
import { type GlassSurfaceProps } from "./surface";
export interface GlassSidebarItem {
    value: string;
    label: ReactNode;
    icon?: ReactNode;
    href?: string;
    disabled?: boolean;
}
export interface GlassSidebarProps extends Omit<GlassSurfaceProps<"nav">, "as" | "defaultValue" | "children"> {
    items: readonly GlassSidebarItem[];
    header?: ReactNode;
    footer?: ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
}
export declare function GlassSidebar({ items, header, footer, value, defaultValue, onValueChange, ...props }: GlassSidebarProps): import("react").JSX.Element;
