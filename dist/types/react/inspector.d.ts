import { type ReactNode } from "react";
import { type GlassSurfaceProps } from "./surface";
export interface GlassInspectorProps extends Omit<GlassSurfaceProps<"aside">, "as" | "title"> {
    /** The heading at the top. */
    title: ReactNode;
    /** Adds a close button, and is called when it is pressed. */
    onClose?: () => void;
    /** What a screen reader calls the close button. Default: "Close inspector". */
    closeLabel?: string;
    /** What stays at the bottom while the rest scrolls. */
    footer?: ReactNode;
}
/** A nonmodal detail pane. The parent owns visibility and focus restoration. */
export declare function GlassInspector({ title, onClose, closeLabel, children, footer, ...props }: GlassInspectorProps): import("react").JSX.Element;
