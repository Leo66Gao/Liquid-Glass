import { type ReactNode } from "react";
import { type GlassSurfaceProps } from "./surface";
export interface GlassInspectorProps extends Omit<GlassSurfaceProps<"aside">, "as" | "title"> {
    title: ReactNode;
    onClose?: () => void;
    closeLabel?: string;
    footer?: ReactNode;
}
/** A nonmodal detail pane. The parent owns visibility and focus restoration. */
export declare function GlassInspector({ title, onClose, closeLabel, children, footer, ...props }: GlassInspectorProps): import("react").JSX.Element;
