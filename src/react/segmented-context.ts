import { createContext } from "react";
import type { KeyboardEvent } from "react";

/** What a segmented control or tab bar tells its items. */
export interface SegmentedState {
  readonly value: string | null;
  readonly kind: "tabs" | "radio";
  readonly disabled: boolean;
  readonly select: (value: string) => void;
  /** True (once) right after a pointer gesture chose a segment: the click that follows is ignored. */
  readonly consumeClick: () => boolean;
}

export const SegmentedContext = createContext<SegmentedState | null>(null);

export const segmentSelector = "[data-lg-segment]";

/** Arrows, Home and End move the focus and the selection. */
export function moveSegmentFocus(
  event: KeyboardEvent<HTMLDivElement>,
  bar: HTMLElement | null,
  choose: (value: string) => void,
): void {
  if (event.defaultPrevented || !bar) return;
  const items = [...bar.querySelectorAll<HTMLButtonElement>(segmentSelector)].filter(
    (item) => !item.disabled && item.closest("[data-lg-segmented]") === bar,
  );
  const current = items.findIndex((item) => item === document.activeElement);
  if (current < 0) return;
  const rtl = getComputedStyle(bar).direction === "rtl";
  let next: number;
  switch (event.key) {
    case "ArrowRight":
      next = current + (rtl ? -1 : 1);
      break;
    case "ArrowLeft":
      next = current + (rtl ? 1 : -1);
      break;
    case "ArrowDown":
      next = current + 1;
      break;
    case "ArrowUp":
      next = current - 1;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = items.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  const target = items[(next + items.length) % items.length];
  if (!target) return;
  target.focus();
  const nextValue = target.dataset.value;
  if (nextValue !== undefined) choose(nextValue);
}
