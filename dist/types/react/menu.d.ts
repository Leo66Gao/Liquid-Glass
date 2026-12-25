import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";
import type { Appearance, MaterialKind, Rect } from "../protocol";
import type { GlassButtonProps } from "./button";
import { type RowAt } from "./menu-slide";
/** Where focus goes as a panel opens; "selected" is its chosen row, or else its first. */
export type FocusOnOpen = "first" | "last" | "selected" | "panel" | "none";
type Side = "top" | "bottom" | "left" | "right";
type Align = "start" | "center" | "end";
type Point = {
    readonly x: number;
    readonly y: number;
};
interface MenuContext {
    readonly open: boolean;
    /**
     * Open or close the menu. Opening at a `point` (viewport px) grows it from there, a context
     * menu; opening without one grows it from its trigger.
     */
    readonly setOpen: (open: boolean, focus?: FocusOnOpen | "trigger", point?: Point) => void;
    /** Close this menu and every menu it opened from, focusing the first trigger. */
    readonly closeAll: () => void;
    /** A nested panel that opens from a menu row. */
    readonly sub: boolean;
    readonly rootId: string;
    readonly stacked?: boolean;
    readonly dismissing?: boolean;
    readonly back?: ReactNode;
    /** Open and close without animating: one submenu taking over from another. */
    readonly instant: boolean;
    readonly triggerId: string;
    readonly popupId: string;
    /** The button (or submenu row) the menu opens from; for a context menu, the region. */
    readonly trigger: React.RefObject<HTMLElement | null>;
    /**
     * Where a context menu was last asked for, in viewport px; null for a menu opened from a
     * button. A new object for every request, even at the same place, so the panel moves there
     * and grows from it afresh.
     */
    readonly point: Point | null;
    readonly focusOnOpen: React.RefObject<FocusOnOpen | null>;
    /** Lights and finds the open panel's row under a finger (see `followFinger`). */
    readonly rows: React.RefObject<RowAt | null>;
    /** Whether a finger's press opened the menu, not the keyboard or the page. */
    readonly pressed: React.RefObject<boolean>;
    /** Proxy element inside the open/closing popup where the trigger's face animates above the glass canvas. */
    readonly faceHost: HTMLDivElement | null;
    readonly setFaceHost: (node: HTMLDivElement | null) => void;
}
export declare const useMenu: (part: string) => MenuContext;
export interface GlassMenuProps {
    /** Controlled visibility. */
    open?: boolean;
    /** Initial visibility when uncontrolled. Default: false. */
    defaultOpen?: boolean;
    /** Called when the user requests a change in visibility. */
    onOpenChange?: (open: boolean) => void;
    /** A `GlassMenuTrigger` and a `GlassMenuPopup`. */
    children?: ReactNode;
}
/**
 * A menu: a `GlassMenuTrigger` and a `GlassMenuPopup` of items. It renders no element of its own,
 * so the trigger sits in the layout as if the menu weren't there; the popup renders over the
 * whole page (see `GlassMenuPopup`).
 */
export declare function GlassMenu({ open: openProp, defaultOpen, onOpenChange, children, }: GlassMenuProps): import("react").JSX.Element;
/**
 * A context menu: a `GlassContextMenuTrigger` (the region it belongs to) and a `GlassMenuPopup`.
 * It opens where the region is right-clicked or long-pressed, or with the keyboard's menu key or
 * Shift+F10, and grows out of that point.
 */
export declare const GlassContextMenu: typeof GlassMenu;
export type GlassContextMenuProps = GlassMenuProps;
export interface GlassMenuTriggerProps extends Omit<GlassButtonProps, "specular"> {
    /**
     * Render this element as the trigger instead of a `GlassButton` (a `GlassToolbarButton` in a
     * toolbar, or any button of your own), with the trigger's props merged into it. A glass
     * trigger morphs into the panel; any other grows the panel out of itself.
     */
    render?: ReactElement;
}
/** The button that opens the menu: a `GlassButton`, or the element given as `render`. */
export declare function GlassMenuTrigger({ ref, onClick, onKeyDown, onPointerDown, render, ...props }: GlassMenuTriggerProps): import("react").JSX.Element;
export interface GlassContextMenuTriggerProps extends ComponentPropsWithRef<"div"> {
    /** Render this element as the region instead of a `div`, with the trigger's props merged in. */
    render?: ReactElement;
    /** Leave the browser's own context menu in place. */
    disabled?: boolean;
    /**
     * Leave right-clicks on matching descendants to them (a selector, such as "a, button, input"):
     * the menu opens only for the region's empty space and whatever doesn't match.
     */
    ignore?: string;
}
/** The region a context menu belongs to. */
export declare function GlassContextMenuTrigger({ render, disabled, ignore, ref, children, onContextMenu, onKeyDown, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, ...props }: GlassContextMenuTriggerProps): import("react").JSX.Element;
export interface GlassMenuPopupProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
    /**
     * Which side of the trigger it opens towards. Default: "bottom". It moves to the other side
     * when there is more room there, and shifts along to stay in the window.
     */
    side?: Side;
    /** How it lines up with the trigger. Default: "start". */
    align?: Align;
    /**
     * How far the panel sits past where it starts, px. Default: 0: like iOS, the panel opens over
     * its button (its top edge on the button's top edge when it opens down), and the button morphs
     * into it. A context menu opens at the pointer.
     */
    offset?: number;
    /** Shifts the panel along its trigger, px (towards the end for "start", the start for "end"). */
    alignOffset?: number;
    /**
     * Where the panel renders. Default: the scene's root element, over the whole page, so nothing
     * the trigger sits in (a sidebar, a scrolling list) clips it.
     */
    container?: HTMLElement | null;
    /** Default: the scene's material. */
    material?: MaterialKind;
    /** A CSS color laid over the glass. Its alpha is the strength. */
    tint?: string | null;
    /** Light or dark whatever the scene is. Default: the scene's. */
    appearance?: Appearance;
    /** The panel's corners. Default: 13 on a Mac, 32 on an iPhone. */
    radius?: number;
    /** Maximum height in pixels before the menu scrolls. Default: 532. */
    maxHeight?: number;
    /** Panel width in pixels. Defaults to the CSS variable --lg-menu-width or 256. */
    width?: number;
}
/** The room a panel keeps from the window's edges, px. */
export declare const VIEWPORT_MARGIN = 8;
interface Placement {
    readonly left: number;
    readonly top: number;
    readonly side: Side;
    readonly maxHeight: number;
}
/**
 * Where a panel of `size` goes for an `anchor`: on `side`, lined up by `align`, kept inside
 * `view` (the window, or what stands in for it: see `frameOf`). "over" starts the panel at the anchor's near edge, covering it (a menu over
 * its button, a context menu at the pointer); "beside" starts it past the far edge (a submenu
 * beside its row). It moves to the other side when that has more room than it needs and this one
 * hasn't, and is as tall as the room it has.
 */
export declare function placePanel(anchor: Rect, size: {
    width: number;
    height: number;
}, side: Side, align: Align, offset: number, alignOffset: number, mode: "over" | "beside", view?: {
    readonly width: number;
    readonly height: number;
}, m?: number): Placement;
/**
 * The menu's panel: floating glass that grows out of its trigger (or the pointer, for a context
 * menu), highlighting the row the pointer or keyboard is on. It renders over the whole
 * page, stays inside the window, and scrolls when taller than the room it has. Closes on Escape,
 * a click outside, Tab or a chosen item. Typing a row's first letters moves to it.
 */
export declare function GlassMenuPopup(props: GlassMenuPopupProps): import("react").JSX.Element;
interface PanelProps extends Omit<GlassMenuPopupProps, "container"> {
    /** A menu of commands, or the listbox of a select. Default: "menu". */
    role?: "menu" | "listbox";
    /** Align the selected option vertically over the trigger when opening. */
    alignItem?: boolean;
    /** Open beside the trigger and keep the trigger visible instead of morphing it away. */
    keepTrigger?: boolean;
}
/** A menu's panel or a select's listbox, over the page (see `GlassMenuPopup`). */
export declare function MenuPopup(props: PanelProps & {
    container?: HTMLElement | null;
}): import("react").ReactPortal | null;
export interface GlassMenuItemProps extends Omit<ComponentPropsWithRef<"div">, "role" | "onSelect"> {
    /**
     * Called when the item is chosen; the menu closes after unless it calls `preventDefault` (or
     * `closeOnSelect` is false).
     */
    onSelect?: (event: Event) => void;
    /** Close the menu once the item is chosen. Default: true. */
    closeOnSelect?: boolean;
    /** Dims it and keeps it from being picked. Default: false. */
    disabled?: boolean;
    /** A symbol before the label. */
    icon?: ReactNode;
    /** A second line of supporting text. */
    subtitle?: ReactNode;
    /** Use the destructive action color. Default: false. */
    destructive?: boolean;
    /** Text at the end of the row, such as a shortcut. */
    detail?: ReactNode;
    /** A choice among several (`menuitemradio`), an on/off choice (`menuitemcheckbox`), or neither. */
    role?: "menuitem" | "menuitemradio" | "menuitemcheckbox";
    /** For a radio or checkbox item: chosen. It shows a leading checkmark. */
    checked?: boolean;
    /** The row for what's open now (the current page): it rests on a pill of its own. */
    current?: boolean;
    /** The color of the pill under the row when it is lit, such as a faint red for a destructive row. */
    tint?: string | null;
    /** The text typing a row's first letters matches. Default: the row's text. */
    label?: string;
    /** Render this element as the row (a link), with the item's props merged into it. */
    render?: ReactElement;
}
/** One row of the menu. */
export declare function GlassMenuItem({ onSelect, closeOnSelect, disabled, icon, subtitle, destructive, detail, role, checked, current, tint, label, render, children, onClick, onKeyDown, ref, ...props }: GlassMenuItemProps): import("react").JSX.Element;
/** A horizontal strip of equally sized icon and label actions. */
export declare function GlassMenuActions(props: ComponentPropsWithRef<"div">): import("react").JSX.Element;
/** A small title over a group of items. */
export declare function GlassMenuHeading(props: ComponentPropsWithRef<"div">): import("react").JSX.Element;
/** A rule between groups of items. */
export declare function GlassMenuSeparator(props: ComponentPropsWithRef<"div">): import("react").JSX.Element;
export interface GlassMenuSubmenuProps extends ComponentPropsWithRef<"div"> {
    /** Expand over the row or open a separate panel beside it. Default: "side" with a mouse, else "stack". */
    presentation?: "stack" | "side";
    /** Called when the submenu opens or closes. */
    onOpenChange?: (open: boolean) => void;
}
/** A nested menu: beside its row with a mouse, as on a Mac, expanding in place on touch. */
export declare function GlassMenuSubmenu({ onOpenChange, presentation: ownPresentation, children, ...props }: GlassMenuSubmenuProps): import("react").JSX.Element;
export interface GlassMenuSubmenuTriggerProps extends Omit<GlassMenuItemProps, "onSelect" | "role" | "closeOnSelect" | "checked" | "render"> {
}
/** The row that opens a submenu: its label, the value it holds (`detail`) and a chevron. */
export declare function GlassMenuSubmenuTrigger({ icon, subtitle, destructive, detail, disabled, tint, label, current, children, ref, onClick, onKeyDown, ...props }: GlassMenuSubmenuTriggerProps): import("react").JSX.Element;
export interface GlassMenuSubmenuPopupProps extends Omit<GlassMenuPopupProps, "align" | "container"> {
    /** Which side of its row it opens on; it moves to the other when there's no room. Default: "right". */
    side?: "left" | "right";
    /**
     * In side presentation, how far the panel sits past its menu's edge, px. Default: -5: as on
     * a Mac, it overlaps the menu a little.
     */
    offset?: number;
}
/** The nested panel. In side presentation its first row lines up with its trigger. */
export declare function GlassMenuSubmenuPopup({ side, offset, ...props }: GlassMenuSubmenuPopupProps): import("react").JSX.Element;
export {};
