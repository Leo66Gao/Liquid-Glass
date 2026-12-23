import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { prefersReducedMotion, useIsomorphicLayoutEffect } from "./hooks";

/** A row's height, px, and how many are drawn to either side of the chosen one. */
const ROW = 32;
const AROUND = 6;
/** How often a list that goes round repeats: enough that no fling reaches an end. */
const LAPS = 60;
/** How long after the last scroll event a wheel counts as stopped, ms. */
const STOPPED_MS = 120;

const wrap = (index: number, count: number) => ((index % count) + count) % count;

export interface WheelProps {
  label: string;
  count: number;
  /** The chosen row, from 0. */
  value: number;
  onValueChange: (value: number) => void;
  text: (index: number) => string;
  /** The list goes round (hours, minutes). */
  round?: boolean;
  /** Radius of the cylinder the rows sit on, px. */
  radius: number;
  style?: CSSProperties;
}

/**
 * One column of a picker wheel. The browser scrolls it, with its own momentum; each row is then
 * moved from the flat list onto a cylinder, and the wheel comes to rest on a row. (Shape measured on iOS 27.3.)
 */
export function Wheel({ label, count, value, onValueChange, text, round, radius, style }: WheelProps) {
  const laps = round ? LAPS : 1;
  const home = (round ? Math.floor(laps / 2) * count : 0) + value;
  const [center, setCenter] = useState(home);
  const scroller = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const touched = useRef(false);
  const height = radius * 2;

  const bend = () => {
    const node = scroller.current;
    if (!node) return;
    for (const row of node.querySelectorAll<HTMLElement>("[data-lg-wheel-row]")) {
      const flat = Number(row.dataset.index) * ROW - node.scrollTop;
      const angle = flat / radius;
      const seen = Math.abs(angle) < 1.5;
      row.style.visibility = seen ? "" : "hidden";
      if (!seen) continue;
      const near = Math.max(0, 1 - Math.abs(flat) / ROW);
      const across = 0.92 + 0.08 * near;
      row.style.transform = `translateY(${radius * Math.sin(angle) - flat}px) scale(${across},${across * Math.cos(angle)})`;
      row.style.opacity = String(near > 0.5 ? 1 : 0.42 * Math.cos(angle));
    }
  };

  // The value set from outside, or a round list brought back to its middle lap.
  useIsomorphicLayoutEffect(() => {
    const node = scroller.current;
    if (!node) return;
    if (wrap(Math.round(node.scrollTop / ROW), count) !== value || node.scrollTop === 0)
      node.scrollTop = home * ROW;
    setCenter(Math.round(node.scrollTop / ROW));
  }, [value, count, home]);
  useIsomorphicLayoutEffect(bend);
  useIsomorphicLayoutEffect(() => () => window.clearTimeout(timer.current), []);

  const last = count * laps - 1;
  const glideTo = (index: number) =>
    scroller.current?.scrollTo({
      top: index * ROW,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  const settle = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const node = scroller.current;
      if (!node || touched.current) return;
      const index = Math.min(last, Math.max(0, Math.round(node.scrollTop / ROW)));
      if (Math.abs(node.scrollTop - index * ROW) > 0.75) return glideTo(index);
      const next = wrap(index, count);
      // A list that goes round continues from its middle lap, which looks the same.
      if (round) node.scrollTop = (Math.floor(laps / 2) * count + next) * ROW;
      if (next !== value) onValueChange(next);
    }, STOPPED_MS);
  };
  const scrolled = () => {
    const node = scroller.current;
    if (!node) return;
    setCenter(Math.round(node.scrollTop / ROW));
    bend();
    settle();
  };
  const hold = (held: boolean) => {
    touched.current = held;
    if (!held) settle();
  };
  const step = (by: number) => {
    const next = round ? wrap(value + by, count) : Math.min(count - 1, Math.max(0, value + by));
    if (next !== value) onValueChange(next);
  };
  const first = Math.max(0, center - AROUND);
  const rows = Array.from(
    { length: Math.max(0, Math.min(last, center + AROUND) - first + 1) },
    (_, at) => first + at,
  );
  return (
    <div
      ref={scroller}
      data-lg-wheel=""
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={count - 1}
      aria-valuenow={value}
      aria-valuetext={text(value)}
      style={{ height, ...style }}
      onScroll={scrolled}
      onTouchStart={() => hold(true)}
      onTouchEnd={() => hold(false)}
      onTouchCancel={() => hold(false)}
      onKeyDown={(event: KeyboardEvent) => {
        const by = { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5 }[event.key];
        if (!by) return;
        event.preventDefault();
        step(by);
      }}
    >
      <div
        aria-hidden="true"
        style={{ position: "relative", height: (last + 1) * ROW + height - ROW }}
      >
        {rows.map((index) => (
          <div
            key={index}
            data-lg-wheel-row=""
            data-index={index}
            style={{ top: index * ROW + (height - ROW) / 2, height: ROW, lineHeight: `${ROW}px` }}
            onClick={() => glideTo(index)}
          >
            {text(wrap(index, count))}
          </div>
        ))}
      </div>
    </div>
  );
}
