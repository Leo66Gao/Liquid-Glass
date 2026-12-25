import { useMemo, useRef, useState } from "react";
import type { ComponentPropsWithRef, KeyboardEvent } from "react";
import type { Appearance, MaterialKind } from "../protocol";
import { GlassDialog, useDialog } from "./dialog";
import { useGlassHaptic } from "./haptics";
import { useControllable, useIsomorphicLayoutEffect, useMergedRef } from "./hooks";
import { PopoverPanel } from "./popover";
import { Wheel } from "./wheel";

export interface GlassDatePickerProps
  extends Omit<ComponentPropsWithRef<"div">, "defaultValue" | "onChange" | "children" | "role"> {
  /** The date, if you keep it yourself. */
  value?: Date;
  /** Default: now. */
  defaultValue?: Date;
  /** Called with the new date. */
  onValueChange?: (value: Date) => void;
  /** What can be picked. Default: "date". */
  mode?: "date" | "time" | "date-time";
  /** The first date that can be picked. */
  min?: Date;
  /** The last date that can be picked. */
  max?: Date;
  /** Language and region of names, order and first weekday, such as "en-GB". Default: the browser's. */
  locale?: string;
  /** Dims it and ignores input. */
  disabled?: boolean;
  /** Submit in forms under this name, as an ISO date and time. */
  name?: string;
  /** Default: the scene's material. */
  material?: MaterialKind;
  /** Light or dark whatever the scene is. Default: the scene's. */
  appearance?: Appearance;
}

type Page = "date" | "time";

const daysIn = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
/** The start of `date`'s day, to compare days whatever their time. */
const day = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

/** The weekday a week starts on, 0 for Sunday. */
export function firstWeekday(locale?: string): number {
  try {
    const at = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale) as
      Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
    return ((at.getWeekInfo?.() ?? at.weekInfo)?.firstDay ?? 7) % 7;
  } catch {
    return 0;
  }
}

/** The days of a month in weeks, with null where a week belongs to another month. */
export function monthGrid(year: number, month: number, first: number): (number | null)[][] {
  const lead = (new Date(year, month, 1).getDay() - first + 7) % 7;
  const cells: (number | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysIn(year, month) }, (_, at) => at + 1),
  ];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, week) => cells.slice(week * 7, week * 7 + 7));
}

/**
 * A date, a time or both: a field for each that opens a glass panel with a calendar or a wheel.
 * As on an iPhone, choosing keeps the panel open; a press outside closes it.
 */
export function GlassDatePicker(props: GlassDatePickerProps) {
  const [open, setOpen] = useState(false);
  return (
    <GlassDialog open={open} onOpenChange={setOpen}>
      <Picker {...props} />
    </GlassDialog>
  );
}

function Picker({
  value,
  defaultValue,
  onValueChange,
  mode = "date",
  min,
  max,
  locale,
  disabled,
  name,
  material,
  appearance,
  ref,
  ...props
}: GlassDatePickerProps) {
  const dialog = useDialog("GlassDatePicker");
  const feedback = useGlassHaptic();
  const [fallback] = useState(() => defaultValue ?? new Date());
  const [date, change] = useControllable(value, fallback, (next) => {
    onValueChange?.(next);
    feedback?.("selection");
  });
  const [page, setPage] = useState<Page>(mode === "time" ? "time" : "date");
  const root = useMergedRef<HTMLDivElement>(
    dialog.trigger as React.RefObject<HTMLDivElement | null>,
    ref,
  );
  const formats = useMemo(
    () => ({
      date: new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }),
      time: new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }),
    }),
    [locale],
  );
  const pick = (next: Date) => {
    const at = Math.min(max?.getTime() ?? Infinity, Math.max(min?.getTime() ?? -Infinity, next.getTime()));
    if (at !== date.getTime()) change(new Date(at));
  };
  const pages: readonly Page[] = mode === "date-time" ? ["date", "time"] : [mode];
  return (
    <>
      <div role="group" {...props} ref={root} data-lg-date-picker="">
        {pages.map((each) => (
          <button
            key={each}
            type="button"
            disabled={disabled}
            aria-haspopup="dialog"
            aria-expanded={dialog.open && page === each}
            onClick={() => {
              dialog.setOpen(!(dialog.open && page === each));
              setPage(each);
            }}
          >
            {/* Server and browser may disagree on the time zone. */}
            <span suppressHydrationWarning>{formats[each].format(date)}</span>
          </button>
        ))}
        {name && <input type="hidden" name={name} value={date.toISOString()} suppressHydrationWarning />}
      </div>
      <PopoverPanel
        data-lg-date-panel={page}
        aria-label={page === "date" ? "Date" : "Time"}
        width={page === "date" ? 320 : 232}
        side="bottom"
        align="start"
        offset={9}
        inset={{ along: -4, margin: 16 }}
        arrow={false}
        material={material}
        appearance={appearance}
      >
        {page === "date" ? (
          <Calendar date={date} pick={pick} min={min} max={max} locale={locale} />
        ) : (
          <Clock date={date} pick={pick} locale={locale} format={formats.time} />
        )}
      </PopoverPanel>
    </>
  );
}

const Chevron = ({ d, size }: { d: string; size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" aria-hidden="true">
    <path d={d} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface PageProps {
  readonly date: Date;
  readonly pick: (next: Date) => void;
  readonly locale: string | undefined;
}

function Calendar({ date, pick, min, max, locale }: PageProps & { min?: Date; max?: Date }) {
  const [shown, setShown] = useState({ year: date.getFullYear(), month: date.getMonth() });
  const [jumping, setJumping] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  /** Set when the keyboard moved to another day, which takes the focus once it is drawn. */
  const follow = useRef(false);
  const { year, month } = shown;
  const names = useMemo(() => {
    const at = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, options);
    const first = firstWeekday(locale);
    const short = at({ weekday: "short" });
    const long = at({ weekday: "long" });
    const months = at({ month: "long" });
    return {
      first,
      // 7 January 2024 was a Sunday.
      weekdays: Array.from({ length: 7 }, (_, index) => {
        const on = new Date(2024, 0, 7 + first + index);
        return { short: short.format(on), long: long.format(on) };
      }),
      months: Array.from({ length: 12 }, (_, index) => months.format(new Date(2024, index, 1))),
      title: at({ month: "long", year: "numeric" }),
      full: at({ dateStyle: "full" }),
    };
  }, [locale]);
  const at = (d: number, m = month, y = year) =>
    new Date(y, m, d, date.getHours(), date.getMinutes(), date.getSeconds());
  const allowed = (on: Date) =>
    (!min || day(on) >= day(min)) && (!max || day(on) <= day(max));
  const turn = (by: number) => {
    const to = new Date(year, month + by, 1);
    setShown({ year: to.getFullYear(), month: to.getMonth() });
  };
  useIsomorphicLayoutEffect(() => {
    if (!follow.current) return;
    follow.current = false;
    grid.current?.querySelector<HTMLElement>("[aria-pressed=true]")?.focus({ preventScroll: true });
  });
  const key = (event: KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const by = { ArrowLeft: -rtl, ArrowRight: rtl, ArrowUp: -7, ArrowDown: 7 }[event.key];
    const from = Number((event.target as HTMLElement).dataset.day);
    if (!by || !from) return;
    event.preventDefault();
    const to = at(from + by);
    if (!allowed(to)) return;
    follow.current = true;
    setShown({ year: to.getFullYear(), month: to.getMonth() });
    pick(to);
  };
  const today = new Date();
  const weeks = monthGrid(year, month, names.first);
  const chosenHere = date.getFullYear() === year && date.getMonth() === month;
  return (
    <>
      <div data-lg-calendar-head="">
        <button type="button" data-lg-calendar-title="" aria-expanded={jumping} onClick={() => setJumping(!jumping)}>
          <span aria-live="polite">{names.title.format(new Date(year, month, 1))}</span>
          <Chevron size={16} d={jumping ? "m4 8.5 8 8 8-8" : "m8.5 4 8 8-8 8"} />
        </button>
        {!jumping && (
          <>
            <button type="button" aria-label="Previous month" onClick={() => turn(-1)}>
              <Chevron size={24} d="M15.8 4 8 12l7.8 8" />
            </button>
            <button type="button" aria-label="Next month" onClick={() => turn(1)}>
              <Chevron size={24} d="M8.2 4 16 12l-7.8 8" />
            </button>
          </>
        )}
      </div>
      {jumping ? (
        <div data-lg-wheels="">
          <Wheel
            label="Month" round count={12} value={month} radius={86} text={(index) => names.months[index]!}
            style={{ width: 138, textAlign: "start", paddingInlineStart: 22 }}
            onValueChange={(next) => {
              setShown({ year, month: next });
              pick(at(Math.min(date.getDate(), daysIn(year, next)), next));
            }}
          />
          <Wheel
            label="Year" count={9999} value={year - 1} radius={86} text={(index) => String(index + 1)}
            style={{ width: 118 }}
            onValueChange={(next) => {
              setShown({ year: next + 1, month });
              pick(at(Math.min(date.getDate(), daysIn(next + 1, month)), month, next + 1));
            }}
          />
        </div>
      ) : (
        <div ref={grid} data-lg-calendar="" data-weeks={weeks.length} onKeyDown={key}>
          {names.weekdays.map(({ short, long }) => (
            <abbr key={long} title={long}>{short}</abbr>
          ))}
          {weeks.flat().map((d, index) => {
            if (d === null) return <span key={`empty${index}`} />;
            const on = at(d);
            const chosen = sameDay(on, date);
            return (
              <button
                key={d}
                type="button"
                data-day={d}
                aria-label={names.full.format(on)}
                aria-pressed={chosen}
                aria-current={sameDay(on, today) ? "date" : undefined}
                disabled={!allowed(on)}
                tabIndex={chosen || (!chosenHere && d === 1) ? 0 : -1}
                onClick={() => pick(on)}
              >
                {d}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}

function Clock({ date, pick, locale, format }: PageProps & { format: Intl.DateTimeFormat }) {
  const twelve = format.resolvedOptions().hour12 === true;
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const at = (h: number, m: number) =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m, date.getSeconds());
  const halves = useMemo(
    () =>
      [9, 15].map(
        (hour) =>
          new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true })
            .formatToParts(new Date(2024, 0, 1, hour))
            .find((part) => part.type === "dayPeriod")?.value ?? (hour < 12 ? "AM" : "PM"),
      ),
    [locale],
  );
  const width = twelve ? 60 : 73;
  return (
    <div data-lg-wheels="">
      <Wheel
        label="Hours" round radius={72} style={{ width }}
        count={twelve ? 12 : 24}
        value={twelve ? hours % 12 : hours}
        text={(index) => String(twelve ? index || 12 : index).padStart(twelve ? 1 : 2, "0")}
        onValueChange={(next) => pick(at(twelve ? next + (hours >= 12 ? 12 : 0) : next, minutes))}
      />
      <Wheel
        label="Minutes" round radius={72} style={{ width }} count={60} value={minutes}
        text={(index) => String(index).padStart(2, "0")}
        onValueChange={(next) => pick(at(hours, next))}
      />
      {twelve && (
        <Wheel
          label="AM or PM" radius={72} style={{ width }} count={2} value={hours >= 12 ? 1 : 0}
          text={(index) => halves[index]!}
          onValueChange={(next) => pick(at((hours % 12) + next * 12, minutes))}
        />
      )}
    </div>
  );
}
