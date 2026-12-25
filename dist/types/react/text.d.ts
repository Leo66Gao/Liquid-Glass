import { type ComponentPropsWithRef, type ElementType } from "react";
import type { Appearance, MaterialKind } from "../protocol";
export interface GlassTextOwnProps {
    /** The element type to render. Default: "span". */
    as?: ElementType;
    /** What it says, in the element's own font. Best large and heavy, such as a clock. */
    children: string;
    /** Default: "clear". */
    material?: MaterialKind;
    /** CSS color laid over the glass; its alpha is the strength. */
    tint?: string | null;
    /** Light or dark glass whatever the scene's appearance. */
    appearance?: Appearance;
    /** Adapt to what is behind. Default: the scene's `adaptive`. */
    adaptive?: boolean;
}
export type GlassTextProps = GlassTextOwnProps & Omit<ComponentPropsWithRef<"span">, keyof GlassTextOwnProps>;
/** Text made of glass, like the clock on an iPhone's Lock Screen. It is still text to read, select and find. */
export declare function GlassText({ as: Tag, material, tint, appearance, adaptive, ref, children, ...props }: GlassTextProps): import("react").JSX.Element;
