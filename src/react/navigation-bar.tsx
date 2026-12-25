import { useRef, type ComponentPropsWithRef, type ReactNode } from "react";
import { useIsomorphicLayoutEffect, useMergedRef } from "./hooks";

export interface GlassNavigationBarProps extends Omit<ComponentPropsWithRef<"div">, "title" | "children"> {
  /** The page's title. */
  title: string;
  /** What sits before the title, such as a back button. */
  leading?: ReactNode;
  /** What sits at the other end, such as an Add button. */
  trailing?: ReactNode;
  /** Show a large title until the page is scrolled. Default: true. */
  largeTitle?: boolean;
  /** How the page ends under the bar: a fade, a line or neither. Default: "soft". */
  scrollEdge?: "soft" | "hard" | "none";
  /** Defaults to the nearest vertical scrolling ancestor or the document. */
  scrollTarget?: HTMLElement | null;
}

function scroller(node: HTMLElement): HTMLElement | Window {
  for (let el = node.parentElement; el && el !== document.body; el = el.parentElement) {
    if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(el).overflowY)) return el;
  }
  return window;
}

/** Place first in the scroll view. The heading scrolls naturally under the sticky actions. */
export function GlassNavigationBar({
  title, leading, trailing, largeTitle = true, scrollEdge = "soft", scrollTarget, ref, ...props
}: GlassNavigationBarProps) {
  const row = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const merged = useMergedRef(row, ref);
  useIsomorphicLayoutEffect(() => {
    const node = row.current;
    if (!node) return;
    const target = scrollTarget ?? scroller(node);
    const update = () => {
      const y = Math.max(0, target instanceof HTMLElement ? target.scrollTop : window.scrollY);
      const distance = heading.current?.offsetHeight || node.offsetHeight || 1;
      const progress = Math.min(1, y / distance);
      const value = String(progress);
      if (node.style.getPropertyValue("--lg-collapse") !== value) {
        node.style.setProperty("--lg-collapse", value);
      }
    };
    update();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
    observer?.observe(node);
    if (heading.current) observer?.observe(heading.current);
    target.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      target.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [largeTitle, scrollTarget]);
  return <>
    <div {...props} ref={merged} data-lg-navigation="" data-lg-edge={scrollEdge}>
      <div data-lg-nav-leading="">{leading}</div>
      {largeTitle
        ? <span data-lg-inline-title="" aria-hidden="true">{title}</span>
        : <h1>{title}</h1>}
      <div data-lg-nav-trailing="">{trailing}</div>
    </div>
    {largeTitle && <h1 ref={heading} data-lg-large-title="">{title}</h1>}
  </>;
}
