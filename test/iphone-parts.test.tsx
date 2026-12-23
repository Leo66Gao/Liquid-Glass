// @vitest-environment jsdom
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, test, vi } from "vite-plus/test";
import {
  GlassActionSheet,
  GlassActionSheetAction,
  GlassActionSheetPopup,
  GlassActionSheetTitle,
  GlassActionSheetTrigger,
  GlassDatePicker,
  GlassEditMenu,
  GlassEditMenuItem,
  GlassPageControl,
  GlassStepper,
} from "../src/react";
import { liftPlace, liftRegion } from "../src/react/context-lift";
import { injectStyles } from "../src/scene/styles";
import { monthGrid } from "../src/react/date-picker";

/** Without a scene the pointer decides: coarse is an iPhone. */
const pointer = (mac: boolean) =>
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: mac && /pointer:\s*fine|hover:\s*hover/.test(query),
    addEventListener() {},
    removeEventListener() {},
  }));

let unmount: (() => void) | undefined;
const render = (node: ReactNode) => {
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);
  act(() => root.render(node));
  unmount = () => act(() => root.unmount());
  return host;
};
const click = (node: Element | null | undefined) => act(() => (node as HTMLElement).click());

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  pointer(false);
});
afterEach(() => {
  unmount?.();
  unmount = undefined;
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

test("an iPhone's stepper and page dots are plain until a material asks for glass", () => {
  const host = render(
    <>
      <GlassStepper aria-label="Copies" defaultValue={1} />
      <GlassPageControl count={3} />
      <GlassStepper aria-label="Glass" material="regular" />
    </>,
  );
  expect(host.querySelectorAll("[data-lg-stepper=flat]")).toHaveLength(1);
  expect(host.querySelector("[data-lg-pages=flat]")?.getAttribute("aria-valuetext")).toBe("1 of 3");
  expect(host.querySelector("[aria-label=Glass]")?.getAttribute("data-lg-stepper")).toBe("");
  pointer(true);
  const mac = render(<GlassStepper aria-label="Copies" />);
  expect(mac.querySelector("[data-lg-stepper]")?.getAttribute("data-lg-stepper")).toBe("");
});

test("an action sheet opens from its button on an iPhone, and along the bottom elsewhere", () => {
  const chosen = vi.fn();
  const sheet = (trigger: boolean) => (
    <GlassActionSheet defaultOpen={!trigger}>
      {trigger && <GlassActionSheetTrigger>More</GlassActionSheetTrigger>}
      <GlassActionSheetPopup>
        <GlassActionSheetTitle>Photo</GlassActionSheetTitle>
        <GlassActionSheetAction onClick={chosen}>Copy</GlassActionSheetAction>
      </GlassActionSheetPopup>
    </GlassActionSheet>
  );
  const host = render(sheet(true));
  click(host.querySelector("button"));
  const popover = document.querySelector("[data-lg-popover][data-lg-action-sheet]");
  expect(popover).not.toBeNull();
  click(popover!.querySelector("[data-lg-sheet-action]"));
  expect(chosen).toHaveBeenCalledTimes(1);
  unmount!();
  // Nothing to point at.
  render(sheet(false));
  expect(document.querySelector("[data-lg-dialog-popup][data-lg-action-sheet]")).not.toBeNull();
  expect(document.querySelector("[data-lg-popover]")).toBeNull();
});

test("the edit menu acts, then asks to close", () => {
  const log: string[] = [];
  render(
    <GlassEditMenu open at={{ x: 100, y: 200 }} onOpenChange={(open) => log.push(`open ${open}`)}>
      <GlassEditMenuItem onSelect={() => log.push("copy")}>Copy</GlassEditMenuItem>
    </GlassEditMenu>,
  );
  click(document.querySelector("[data-lg-edit-item]"));
  expect(log).toEqual(["copy", "open false"]);
  act(() => void document.body.dispatchEvent(new Event("pointerdown", { bubbles: true })));
  expect(log).toHaveLength(3);
});

test("months are laid out in weeks from the region's first weekday", () => {
  const august = monthGrid(2026, 7, 1);
  expect(august).toHaveLength(6);
  expect(august[0]).toEqual([null, null, null, null, null, 1, 2]);
  expect(august[5]![0]).toBe(31);
  expect(monthGrid(2026, 1, 0)).toHaveLength(4);
  expect(monthGrid(2024, 1, 1).flat().filter(Boolean)).toHaveLength(29);
});

test("the date picker keeps the time, respects its limits and follows the arrow keys", () => {
  const seen: Date[] = [];
  const host = render(
    <GlassDatePicker
      locale="en-GB"
      defaultValue={new Date(2026, 11, 30, 18, 5)}
      min={new Date(2026, 11, 10)}
      onValueChange={(date) => seen.push(date)}
    />,
  );
  click(host.querySelector("button"));
  const day = (d: number) => document.querySelector<HTMLButtonElement>(`[data-day="${d}"]`)!;
  expect(day(30).getAttribute("aria-pressed")).toBe("true");
  expect(day(9).disabled).toBe(true);
  expect(day(10).disabled).toBe(false);
  click(day(31));
  expect(seen.at(-1)).toEqual(new Date(2026, 11, 31, 18, 5));
  const press = (key: string) =>
    act(() => void day(31).dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })));
  press("ArrowRight");
  expect(seen.at(-1)).toEqual(new Date(2027, 0, 1, 18, 5));
  expect(document.querySelector("[data-lg-calendar-title]")?.textContent).toBe("January 2027");
  expect(document.activeElement).toBe(day(1));
});

test("the picker's wheels step with the keyboard, and AM and PM show where they are used", () => {
  const seen: Date[] = [];
  const host = render(
    <GlassDatePicker
      mode="time"
      locale="en-US"
      defaultValue={new Date(2026, 0, 1, 23, 59)}
      onValueChange={(date) => seen.push(date)}
    />,
  );
  click(host.querySelector("button"));
  const wheels = [...document.querySelectorAll<HTMLElement>("[data-lg-wheel]")];
  expect(wheels.map((wheel) => wheel.getAttribute("aria-valuetext"))).toEqual(["11", "59", "PM"]);
  const press = (wheel: HTMLElement, key: string) =>
    act(() => void wheel.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })));
  press(wheels[1]!, "ArrowDown");
  expect(seen.at(-1)).toEqual(new Date(2026, 0, 1, 23, 0));
  press(wheels[2]!, "ArrowUp");
  expect(seen.at(-1)).toEqual(new Date(2026, 0, 1, 11, 0));
});

test("what a context menu belongs to grows, stays on screen and makes room for the menu", () => {
  const view = { width: 402, height: 874 };
  const lift = liftPlace({ x: 20, y: 300, width: 160, height: 90 }, { width: 250, height: 146 }, view)!;
  // Apple's, photographed on iOS 27.3.
  expect(lift.item.x).toBeCloseTo(16);
  expect(lift.item.y).toBeCloseTo(293.25);
  expect(lift.item.width).toBeCloseTo(184);
  expect(lift.menu.top).toBeCloseTo(413, 0);
  const low = liftPlace({ x: 300, y: 800, width: 80, height: 60 }, { width: 250, height: 146 }, view)!;
  expect(low.menu.top + 146).toBeLessThanOrEqual(858);
  expect(low.menu.left + 250).toBeLessThanOrEqual(386);
  // A region as tall as the screen stays where it is, and the menu opens at the finger.
  expect(liftPlace({ x: 0, y: 0, width: 402, height: 874 }, { width: 250, height: 146 }, view)).toBeNull();
});

test("only a held region is hidden, not glass whose labels are being read", () => {
  injectStyles();
  const region = document.body.appendChild(document.createElement("div"));
  const panel = document.body.appendChild(document.createElement("div"));
  // The capture marks what it reads with this one.
  const read = document.body.appendChild(document.createElement("div"));
  read.setAttribute("data-lg-lifted", "");
  const box = { x: 0, y: 0, width: 10, height: 10 };
  const lifted = liftRegion(region, panel, box, box);
  expect(region.hasAttribute("data-lg-lifted")).toBe(false);
  const css = document.querySelector("style[data-lg-styles]")!.textContent!;
  const hiding = [...css.matchAll(/^(\[[\w-]+\])\{opacity:0!important\}/gm)].map((rule) => rule[1]!);
  expect(hiding.some((rule) => region.matches(rule))).toBe(true);
  expect(hiding.some((rule) => read.matches(rule))).toBe(false);
  lifted.remove();
  expect(hiding.some((rule) => region.matches(rule))).toBe(false);
});
