import { useEffect, useRef, useState, type ComponentPropsWithRef } from "react";
import { useGlassHaptic } from "./haptics";
import { useControllable, useFormReset, useMergedRef } from "./hooks";
import { GlassPopover, GlassPopoverPopup, GlassPopoverTrigger } from "./popover";
import { StepArrows } from "./stepper";

// Days are "YYYY-MM-DD", as in <input type="date">. Noon UTC keeps the arithmetic clear of clock changes.
const parse = (day: string | undefined) => {
  const match = /^(\d{4,6})-(\d\d)-(\d\d)/.exec(day ?? "");
  return match ? new Date(Date.UTC(+match[1]!, +match[2]! - 1, +match[3]!, 12)) : null;
};
const format = (date: Date) => date.toISOString().slice(0, 10);
const add = (date: Date, days: number) => new Date(date.getTime() + days * 864e5);
const month = (date: Date, by = 0) => new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + by, 1, 12));
/** The same day of another month, or that month's last day. */
const shift = (date: Date, by: number) => {
  const last = add(month(date, by + 1), -1).getUTCDate();
  return add(month(date, by), Math.min(date.getUTCDate(), last) - 1);
};
const today = () => {
  const now = new Date();
  return format(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12)));
};
const firstDay = (locale?: string) => {
  try {
    const tag = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number };
    };
    return (tag.getWeekInfo?.() ?? tag.weekInfo)?.firstDay ?? 1;
  } catch {
    return 1;
  }
};

export interface GlassCalendarProps extends Omit<ComponentPropsWithRef<"div">, "defaultValue" | "onChange"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (day: string) => void;
  min?: string;
  max?: string;
  locale?: string;
  /** 1 is Monday, 7 is Sunday. Default: the locale's. */
  weekStart?: number;
  /** "small" is the Mac's calendar, "large" fits a finger. Default: "large". */
  size?: "small" | "large";
  disabled?: boolean;
}

/** One month to pick a day from. Arrows move by day and week, Page Up and Down by month. */
export function GlassCalendar({
  value, defaultValue = "", onValueChange, min, max, locale, weekStart, size = "large", disabled, ...props
}: GlassCalendarProps) {
  const feedback = useGlassHaptic();
  const [day, choose] = useControllable(value, defaultValue, onValueChange);
  // Today and the locale's week are the viewer's, not the server's.
  const [now, setNow] = useState("");
  const [start, setStart] = useState(weekStart ?? 1);
  useEffect(() => { setNow(today()); if (weekStart === undefined) setStart(firstDay(locale)); }, [locale, weekStart]);
  const [view, setView] = useState<string | null>(null);
  const [seen, setSeen] = useState(day);
  if (seen !== day) { setSeen(day); setView(null); }
  const shown = parse(view ?? (day || now)) ?? new Date(Date.UTC(2026, 0, 1, 12));
  const first = month(shown);
  const lead = (first.getUTCDay() - (start % 7) + 7) % 7;
  const names = (options: Intl.DateTimeFormatOptions, date: Date) =>
    new Intl.DateTimeFormat(locale ?? (now ? undefined : "en"), { ...options, timeZone: "UTC" }).format(date);
  const out = (d: string) => !!disabled || (!!min && d < min) || (!!max && d > max);
  const grid = useRef<HTMLTableElement>(null);
  const move = useRef(false);
  useEffect(() => {
    if (!move.current) return;
    move.current = false;
    grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus();
  });
  const current = format(shown);
  const go = (date: Date, focus = false) => { move.current = focus; setView(format(date)); };
  return (
    <div role="group" aria-label={names({ month: "long", year: "numeric" }, first)} {...props} data-lg-calendar="" data-size={size}>
      <header>
        <strong aria-live="polite">{names({ month: size === "small" ? "short" : "long", year: "numeric" }, first)}</strong>
        <button type="button" aria-label="Previous month" disabled={disabled} onClick={() => go(shift(shown, -1))}><svg viewBox="0 0 8 8" aria-hidden="true"><path d="M7 .8v6.4L.9 4Z" /></svg></button>
        <button type="button" aria-label="Today" disabled={disabled} onClick={() => go(parse(today())!)}><svg viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="3.500" /></svg></button>
        <button type="button" aria-label="Next month" disabled={disabled} onClick={() => go(shift(shown, 1))}><svg viewBox="0 0 8 8" aria-hidden="true"><path d="M1 .8v6.4L7.100 4Z" /></svg></button>
      </header>
      <table ref={grid} onKeyDown={(event) => {
        const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
        const rtl = getComputedStyle(event.currentTarget).direction === "rtl" && Math.abs(by ?? 0) === 1;
        const next = by ? add(shown, rtl ? -by : by)
          : event.key === "PageUp" ? shift(shown, event.shiftKey ? -12 : -1)
          : event.key === "PageDown" ? shift(shown, event.shiftKey ? 12 : 1)
          : event.key === "Home" ? first : event.key === "End" ? add(month(shown, 1), -1) : null;
        if (!next || disabled) return;
        event.preventDefault();
        go(next, true);
      }}>
        <thead><tr>{Array.from({ length: 7 }, (_, i) => {
          const date = add(first, i - lead);
          const short = names({ weekday: "short" }, date);
          return <th key={i} scope="col" abbr={names({ weekday: "long" }, date)}>{size === "small" ? short.slice(0, 2) : short}</th>;
        })}</tr></thead>
        <tbody>{Array.from({ length: 6 }, (_, row) => <tr key={row}>{Array.from({ length: 7 }, (_, i) => {
          const date = add(first, row * 7 + i - lead);
          const id = format(date);
          const other = date.getUTCMonth() !== first.getUTCMonth();
          return <td key={i}><button type="button" tabIndex={id === current ? 0 : -1} disabled={out(id)}
            aria-pressed={id === day} aria-current={id === now ? "date" : undefined}
            aria-label={names({ dateStyle: "full" }, date)} data-out={other || undefined} data-today={id === now || undefined}
            onClick={() => { choose(id); setView(id); feedback?.("selection"); }}>{date.getUTCDate()}</button></td>;
        })}</tr>)}</tbody>
      </table>
    </div>
  );
}

export interface GlassDatePickerProps extends Omit<ComponentPropsWithRef<"input">,
  "type" | "value" | "defaultValue" | "children" | "size"> {
  type?: "date" | "time" | "datetime-local";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Show a button that opens a calendar on glass. Dates only. Default: true. */
  calendar?: boolean;
}

/** A date to type or step, with a calendar on glass. The field itself is the browser's, for its order of day, month and year. */
export function GlassDatePicker({
  type = "date", value, defaultValue = "", onChange, onValueChange, calendar = true, className, style, ref, ...props
}: GlassDatePickerProps) {
  const feedback = useGlassHaptic();
  const [text, set] = useControllable(value, defaultValue, onValueChange);
  const field = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(field, ref);
  useFormReset(field, value === undefined ? () => set(defaultValue) : null);
  const [open, setOpen] = useState(false);
  const fixed = props.disabled || props.readOnly;
  return (
    <span data-lg-date="" className={className} style={style}>
      <span>
        <input {...props} ref={merged} type={type} value={text} onChange={(event) => {
          onChange?.(event);
          if (event.defaultPrevented) return;
          set(event.currentTarget.value);
          feedback?.("selection");
        }} />
        {calendar && type === "date" && (
          <GlassPopover open={open} onOpenChange={setOpen}>
            <GlassPopoverTrigger render={<button type="button" />} aria-label="Open calendar" disabled={fixed}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.700" y="2.700" width="12.600" height="11.600" rx="2.600" /><path d="M2 6.200h12M5 1.200v2.600M11 1.200v2.600" /></svg>
            </GlassPopoverTrigger>
            <GlassPopoverPopup aria-label="Calendar" width={312}>
              <GlassCalendar value={text} min={props.min as string} max={props.max as string}
                onValueChange={(next) => { set(next); setOpen(false); }} />
            </GlassPopoverPopup>
          </GlassPopover>
        )}
      </span>
      <StepArrows up="Later" down="Earlier" noUp={fixed} noDown={fixed} onStep={(direction) => {
        const input = field.current;
        if (!input) return;
        if (!input.value) {
          if (type === "date") set(today());
          return;
        }
        try {
          // The browser keeps to min, max and step.
          if (direction > 0) input.stepUp(type === "date" ? 1 : 60 / (Number(input.step) || 60)); else input.stepDown(type === "date" ? 1 : 60 / (Number(input.step) || 60));
        } catch { return; }
        const next = input.value;
        if (next !== text) { input.value = text; set(next); feedback?.("detent"); }
      }} />
    </span>
  );
}
