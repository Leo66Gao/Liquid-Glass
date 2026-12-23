import { cloneElement, useId, useRef, useState, type ReactElement } from "react";
import { createPortal } from "react-dom";
import { useIsomorphicLayoutEffect } from "./hooks";

export interface GlassTooltipProps {
  text: string;
  children: ReactElement<{ "aria-describedby"?: string }>;
  delay?: number;
  disabled?: boolean;
}

/** Supplementary help for a labelled control. No extra tab stop. */
export function GlassTooltip({ text, children, delay = 500, disabled }: GlassTooltipProps) {
  const id = useId();
  const anchor = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [ready, setReady] = useState(false);
  const [dismissed, dismiss] = useState(false);
  const open = !disabled && !dismissed && (focus || (hover && ready));
  useIsomorphicLayoutEffect(() => {
    if (!hover || disabled) return;
    const timer = window.setTimeout(() => setReady(true), delay);
    return () => window.clearTimeout(timer);
  }, [hover, disabled, delay]);
  useIsomorphicLayoutEffect(() => {
    const target = anchor.current;
    const tip = bubble.current;
    if (!open || !target || !tip) return;
    const place = () => {
      const r = target.getBoundingClientRect();
      const left = r.left + (r.width - tip.offsetWidth) / 2;
      const below = r.bottom + 6;
      tip.style.left = Math.max(6, Math.min(innerWidth - tip.offsetWidth - 6, left)) + "px";
      tip.style.top = Math.max(6, below + tip.offsetHeight > innerHeight - 6
        ? r.top - tip.offsetHeight - 6 : below) + "px";
    };
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        dismiss(true);
      }
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    window.addEventListener("keydown", close, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("keydown", close, true);
    };
  }, [open, text]);
  const description = [children.props["aria-describedby"], !disabled && id].filter(Boolean).join(" ");
  return <span data-lg-tip-anchor="" ref={anchor}
    onPointerEnter={e => { if (e.pointerType === "mouse") { dismiss(false); setHover(true); } }}
    onPointerLeave={() => { setHover(false); setReady(false); }}
    onPointerDown={() => dismiss(true)}
    onFocus={e => { if (e.target.matches(":focus-visible")) { dismiss(false); setFocus(true); } }}
    onBlur={() => setFocus(false)}>
    {cloneElement(children, { "aria-describedby": description || undefined })}
    {typeof document !== "undefined" && createPortal(
      <span ref={bubble} role="tooltip" id={id} hidden={!open} data-lg-tooltip="">{text}</span>, document.body)}
  </span>;
}
