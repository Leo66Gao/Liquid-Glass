import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind } from "../protocol";
export interface GlassEditMenuProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
    /** Whether it shows. */
    open: boolean;
    /** Called when it asks to close. */
    onOpenChange?: (open: boolean) => void;
    /**
     * What it is about, in viewport px: a selection's `getBoundingClientRect()`, or a point. The bar
     * opens above it, or below where there is no room.
     */
    at: {
        readonly x: number;
        readonly y: number;
        readonly width?: number;
        readonly height?: number;
    };
    /** Default: the scene's material. */
    material?: MaterialKind;
    /** Light or dark whatever the scene is. Default: the scene's. */
    appearance?: Appearance;
}
/** An iPhone's bar of text actions over a selection: Cut, Copy, Paste. */
export declare function GlassEditMenu({ open, ...props }: GlassEditMenuProps): import("react").ReactPortal | null;
export interface GlassEditMenuItemProps extends Omit<ComponentPropsWithRef<"button">, "onSelect"> {
    onSelect?: () => void;
}
/** One action of the bar. Choosing it keeps the page's selection and closes the bar. */
export declare function GlassEditMenuItem({ onSelect, onClick, onPointerDown, ...props }: GlassEditMenuItemProps): import("react").JSX.Element;
