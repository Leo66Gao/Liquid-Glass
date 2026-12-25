import { useId, type ReactNode } from "react";
import { GlassSurface, type GlassSurfaceProps } from "./surface";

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
export function GlassInspector({
  title, onClose, closeLabel = "Close inspector", children, footer, ...props
}: GlassInspectorProps) {
  const id = useId();
  return <GlassSurface as="aside" radius={24} floating adaptive={false}
    aria-labelledby={props["aria-label"] ? undefined : id} {...props} data-lg-inspector="">
    <div data-lg-inspector-heading="">
      <h2 id={id}>{title}</h2>
      {onClose && <button type="button" aria-label={closeLabel} onClick={onClose}>×</button>}
    </div>
    <div data-lg-inspector-body="">{children}</div>
    {footer}
  </GlassSurface>;
}
