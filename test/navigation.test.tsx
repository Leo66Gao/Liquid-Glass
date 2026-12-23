// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, expect, test } from "vite-plus/test";
beforeAll(() => {
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    matchMedia: () => ({ matches: true }),
    ResizeObserver: class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  });
  Object.assign(Element.prototype, { getAnimations: () => [] });
});

let root: ReturnType<typeof createRoot> | null = null;
afterEach(() => {
  act(() => root?.unmount());
  root = null;
  document.body.replaceChildren();
});

function mount(element: React.ReactNode) {
  const host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  act(() => root!.render(element));
  return host;
}
import { GlassSidebar } from "../src/react/sidebar";
import { GlassStepper } from "../src/react/stepper";
import { GlassSheet, GlassSheetPopup, GlassSheetTitle } from "../src/react/sheet";

function key(element: Element, key: string) {
  act(() => { element.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })); });
}

test("sidebar skips disabled rows and moves focus without navigating", () => {
  const host = mount(<GlassSidebar defaultValue="one" items={[
    { label: "One", value: "one", href: "#" },
    { label: "Two", value: "two", disabled: true },
    { label: "Three", value: "three" },
  ]} />);
  const first = host.querySelector("a")!;
  const last = host.querySelectorAll("button")[1];
  key(first, "ArrowDown");
  expect(document.activeElement).toBe(last);
  expect(first.getAttribute("aria-current")).toBe("page");
  act(() => last.click());
  expect(host.querySelector("[aria-current]")).toBe(last);
  key(last, "Home");
  expect(document.activeElement).toBe(first);
});

test("stepper handles decimals, shift and bounds", () => {
  const values: number[] = [];
  const host = mount(<GlassStepper defaultValue={.2} step={.1} max={1}
    onValueChange={n => values.push(n)} />);
  const [minus, plus] = host.querySelectorAll("button");
  act(() => plus.click());
  act(() => { plus.dispatchEvent(new MouseEvent("click", { bubbles:true, shiftKey:true })); });
  expect(plus.disabled).toBe(true);
  key(minus, "ArrowDown");
  expect(values).toEqual([.3,1,.9]);
});

test("controlled stepper waits for the parent", () => {
  const values: number[] = [];
  const host = mount(<GlassStepper value={0} onValueChange={n => values.push(n)} />);
  const [minus, plus] = host.querySelectorAll("button");
  act(() => plus.click());
  expect(minus.disabled).toBe(true);
  expect(values).toEqual([1]);
});

test("reduced motion sheet respects keyboard stops", () => {
  mount(<GlassSheet defaultOpen><GlassSheetPopup detents={[.3,.5,1]}>
    <GlassSheetTitle>Details</GlassSheetTitle>
  </GlassSheetPopup></GlassSheet>);
  const handle = document.querySelector("[data-lg-grabber]")!;
  key(handle, "End");
  expect(handle.getAttribute("aria-valuenow")).toBe("100");
  key(handle, "ArrowDown");
  expect(handle.getAttribute("aria-valuenow")).toBe("50");
});

import { SceneContext } from "../src/react/hooks";
import { GlassSurface } from "../src/react/surface";

test("labels stay in the DOM inside content omitted from backdrop capture", () => {
  const drawn: boolean[] = [];
  const scene = {
    addSurface(_element: HTMLElement, options: { labelsInGlass: boolean }) {
      drawn.push(options.labelsInGlass);
      return { update() {}, remove() {} };
    },
  };
  mount(<SceneContext value={{ scene: scene as never, engine: null, root: null, fallback: null }}>
    <div data-lg-ignore=""><GlassSurface labelsInGlass>Inside</GlassSurface></div>
    <GlassSurface labelsInGlass>Outside</GlassSurface>
  </SceneContext>);
  expect(drawn).toEqual([false, true]);
});

import { GlassNavigationBar } from "../src/react/navigation-bar";

test("navigation follows its nested scroller in both directions and cleans up", () => {
  const target = document.createElement("section");
  const host = mount(<GlassNavigationBar title="Library" scrollTarget={target} />);
  const bar = host.querySelector<HTMLElement>("[data-lg-navigation]")!;
  expect(host.querySelectorAll("h1")).toHaveLength(1);
  Object.defineProperty(host.querySelector("h1"), "offsetHeight", { value: 60 });
  for (const [y, progress] of [[30,"0.5"],[500,"1"],[-5,"0"]] as const) {
    target.scrollTop = y;
    target.dispatchEvent(new Event("scroll"));
    expect(bar.style.getPropertyValue("--lg-collapse")).toBe(progress);
  }
  act(() => root!.render(null));
  target.scrollTop = 90;
  target.dispatchEvent(new Event("scroll"));
  expect(bar.style.getPropertyValue("--lg-collapse")).toBe("0");
});

import { GlassTab, GlassTabBar } from "../src/react/tabbar";
test("search expands, clears then closes and preserves the selected tab", () => {
  const changes: boolean[] = [];
  const host = mount(<GlassTabBar defaultValue="b" search={{ onExpandedChange: v => changes.push(v) }}>
    <GlassTab value="a" label="All" icon="A" />
    <GlassTab value="b" label="Saved" icon="B" />
  </GlassTabBar>);
  const toggle = host.querySelector<HTMLButtonElement>("[aria-expanded]")!;
  const field = host.querySelector("input")!;
  act(() => toggle.click());
  expect(document.activeElement).toBe(field);
  expect(host.querySelectorAll("[data-lg-tab]")).toHaveLength(1);
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(field, "tea");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(field.value).toBe("tea");
  key(field, "Escape");
  expect(field.value).toBe("");
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  key(field, "Escape");
  expect(document.activeElement).toBe(toggle);
  expect(host.querySelectorAll("[data-lg-tab]")).toHaveLength(2);
  expect(host.querySelector("[aria-selected=true]")?.textContent).toContain("Saved");
  expect(changes).toEqual([true,false]);
});

import { HapticContext, vibrationFeedback } from "../src/react/haptics";
import { GlassSwitch } from "../src/react/switch";
test("feedback fires once per changed value and never on mounting or a disabled step", () => {
  const events: string[] = [];
  const host = mount(<HapticContext value={kind => events.push(kind)}>
    <GlassSwitch /><GlassStepper max={1} />
  </HapticContext>);
  expect(events).toEqual([]);
  const [toggle, minus, plus] = host.querySelectorAll("button");
  act(() => toggle.click());
  act(() => minus.click());
  act(() => plus.click());
  act(() => plus.click());
  expect(events).toEqual(["toggle","detent"]);
});
test("unsupported vibration can be safely ignored", () => {
  expect(() => vibrationFeedback({ toggle: 1 })("toggle")).not.toThrow();
});

import { GlassDatePicker } from "../src/react/date-picker";
import { GlassNotificationStack } from "../src/react/notification";

test("date fields preserve local values and native validation", () => {
  const values: string[] = [];
  const host = mount(<form><GlassDatePicker aria-label="Day" name="day" min="2024-02-01"
    defaultValue="2024-02-29" onValueChange={v => values.push(v)} /></form>);
  const input = host.querySelector("input")!;
  expect(input.value).toBe("2024-02-29");
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input,"2024-01-10");
    input.dispatchEvent(new Event("input", { bubbles:true }));
  });
  expect(input.validity.rangeUnderflow).toBe(true);
  expect(values).toEqual(["2024-01-10"]);
});

test("notification stack expands, dispatches independent actions and collapses", () => {
  const events: string[] = [];
  const host = mount(<GlassNotificationStack items={[
    { id:"a", title:"First", action:{ label:"Undo", onClick:() => events.push("undo") } },
    { id:"b", title:"Second", onDismiss:() => events.push("dismiss") },
  ]}/>);
  const more = host.querySelector<HTMLButtonElement>("[aria-expanded]")!;
  expect(host.querySelectorAll("[role=status]")).toHaveLength(1);
  act(() => more.click());
  expect(host.querySelectorAll("[role=status]")).toHaveLength(2);
  act(() => host.querySelector<HTMLButtonElement>("#a button")!.click());
  act(() => host.querySelector<HTMLButtonElement>("#b button")!.click());
  act(() => more.click());
  expect(events).toEqual(["undo","dismiss"]);
  expect(host.querySelector("#b")).toBeNull();
});

test("accessory stays mounted as the tab bar folds and yields to search", () => {
  const host = mount(<GlassTabBar defaultValue="a" defaultMinimized search={{}}
    accessory={inline => <span>{inline ? "Mini" : "Player"}</span>}>
    <GlassTab value="a" label="All" icon="A" />
    <GlassTab value="b" label="Saved" icon="B" />
  </GlassTabBar>);
  const part = host.querySelector("[data-lg-tab-accessory]")!;
  expect(part.textContent).toBe("Mini");
  act(() => host.querySelector<HTMLButtonElement>("[data-lg-tab]")!.click());
  expect(part.textContent).toBe("Player");
  act(() => host.querySelector<HTMLButtonElement>("[aria-expanded]")!.click());
  expect(host.querySelector("[data-lg-tab-accessory]")).toBeNull();
});

import {
  GlassCheckbox, GlassRadio, GlassTextField, GlassComboBox, GlassToggleButton,
  GlassGauge, GlassProgress, GlassActivityIndicator,
} from "../src/react/form-controls";

const type = (input: HTMLInputElement, text: string) => act(() => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, text);
  input.dispatchEvent(new Event("input", { bubbles: true }));
});

test("form controls keep native submission, radio exclusion and reset", () => {
  const host = mount(<form>
    <GlassCheckbox name="show" defaultChecked>Show</GlassCheckbox>
    <GlassRadio name="size" defaultChecked value="1">One</GlassRadio>
    <GlassRadio name="size" value="2">Two</GlassRadio>
    <GlassTextField name="title" defaultValue="Title" />
    <GlassComboBox options={["A","A","B"]} name="choice" defaultValue="B" />
  </form>);
  const form = host.querySelector("form")!;
  const items = host.querySelectorAll("input");
  act(() => items[2].click());
  expect(new FormData(form).get("size")).toBe("2");
  expect(items[1].checked).toBe(false);
  type(items[4], "Something else");
  expect(new FormData(form).get("choice")).toBe("Something else");
  act(() => host.querySelector<HTMLButtonElement>("[data-lg-combo]>button")!.click());
  expect(document.querySelectorAll("[role=menuitemradio]")).toHaveLength(2);
  act(() => form.reset());
  expect(Object.fromEntries(new FormData(form))).toEqual({show:"on",size:"1",title:"Title",choice:"B"});
});

test("toggles, bounded indicators and activity expose their state", () => {
  const host = mount(<>
    <GlassToggleButton>Pin</GlassToggleButton>
    <GlassProgress max={10} value={4} />
    <GlassGauge max={8} value={6} />
    <GlassActivityIndicator aria-label="Saving" />
  </>);
  const toggle = host.querySelector("button")!;
  act(() => toggle.click());
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(host.querySelector("progress")?.position).toBe(.4);
  expect(host.querySelector("meter")?.value).toBe(6);
  expect(host.querySelectorAll("[role=status] path")).toHaveLength(8);
});

test("sidebar accepts an off-axis release with no move events, skipping disabled and linked targets", () => {
  const values: string[] = [];
  const host = mount(<GlassSidebar defaultValue="a" onValueChange={v => values.push(v)}
    items={[{value:"a",label:"One"}, {value:"b",label:"Two",disabled:true},
      {value:"c",label:"Three"}, {value:"d",label:"Four",href:"#"}]} />);
  const rows = host.querySelectorAll<HTMLElement>("[data-lg-sidebar-list]>:is(button,a)");
  rows.forEach((r, i) => r.getBoundingClientRect = () => new DOMRect(10, 40*i, 150, 40));
  for (const y of [65, 155, 81]) {
    const send = (type: string, clientY: number) => {
      const e = new MouseEvent(type, {clientY,clientX:300,bubbles:true});
      Object.defineProperty(e, "pointerId", { value: 4 });
      act(() => { rows[0].dispatchEvent(e); });
    };
    send("pointerdown", 10);
    send("pointerup", y);
  }
  expect(values).toEqual(["c"]);
});

import { GlassInspector } from "../src/react/inspector";
import { GlassLevelSlider } from "../src/react/level-slider";
import { GlassSplitButton } from "../src/react/split-button";
import { GlassMenuItem } from "../src/react/menu";

test("inspector labels its aside and keeps menu and primary actions separate", () => {
  const calls: string[] = [];
  const host = mount(<GlassInspector title="Selection" onClose={() => calls.push("close")}>
    <GlassSplitButton label="Save" menuLabel="Other formats" onAction={() => calls.push("save")}>
      <GlassMenuItem onSelect={() => calls.push("copy")}>Save copy</GlassMenuItem>
    </GlassSplitButton>
  </GlassInspector>);
  const panel = host.querySelector("aside")!;
  expect(panel.getAttribute("aria-labelledby")).toBe(panel.querySelector("h2")!.id);
  const [close, main, menu] = panel.querySelectorAll("button");
  act(() => main.click());
  expect(menu.getAttribute("aria-haspopup")).toBe("menu");
  act(() => menu.click());
  expect(menu.getAttribute("aria-expanded")).toBe("true");
  act(() => document.querySelector<HTMLElement>('[role="menuitem"]')!.click());
  act(() => close.click());
  expect(calls).toEqual(["save", "copy", "close"]);
});

test("vertical levels use native range semantics and disabled split buttons block both actions", () => {
  const values: number[] = [];
  const host = mount(<>
    <GlassLevelSlider orientation="vertical" aria-label="Volume" defaultValue={20}
      onValueChange={n => values.push(n)} icon="V" />
    <GlassSplitButton disabled label="Add" menuLabel="More" onAction={() => values.push(-1)}>
      <GlassMenuItem>Insert</GlassMenuItem>
    </GlassSplitButton>
  </>);
  const range = host.querySelector("input")!;
  expect(range.getAttribute("aria-orientation")).toBe("vertical");
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(range, "65");
    range.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(range.parentElement!.style.getPropertyValue("--lg-fill")).toBe("65%");
  for (const button of host.querySelectorAll("button")) expect(button.disabled).toBe(true);
  expect(values).toEqual([65]);
});

import { GlassWheelPicker } from "../src/react/wheel-picker";
test("wheel picker supports direct selection, keyboard bounds and form values", () => {
  const host = mount(<GlassWheelPicker name="size" defaultValue="M"
    options={["S","M","L"].map(value => ({value, label:value}))}/>);
  const wheel = host.querySelector<HTMLElement>('[role="listbox"]')!;
  const field = host.querySelector("input")!;
  expect(field.value).toBe("M");
  key(wheel, "ArrowDown");
  key(wheel, "End");
  expect(field.value).toBe("L");
  act(() => host.querySelector<HTMLElement>('[role="option"]')!.click());
  expect(field.value).toBe("S");
  expect(wheel.getAttribute("aria-activedescendant")).toBe(host.querySelector("[aria-selected=true]")!.id);
});

import { GlassTooltip } from "../src/react/tooltip";
import { GlassButton } from "../src/react/button";
test("tooltip preserves descriptions and Escape dismisses help without moving focus", () => {
  const host = mount(<GlassTooltip text="Add a layer">
    <GlassButton aria-describedby="hint" variant="prominent">Add</GlassButton>
  </GlassTooltip>);
  const button = host.querySelector("button")!;
  const tip = document.querySelector<HTMLElement>('[role="tooltip"]')!;
  expect(button.hasAttribute("data-lg-prominent")).toBe(true);
  expect(button.getAttribute("aria-describedby")).toBe("hint " + tip.id);
  act(() => button.focus());
  expect(tip.hidden).toBe(false);
  key(button, "Escape");
  expect(tip.hidden).toBe(true);
  expect(document.activeElement).toBe(button);
});

import { GlassCalendar } from "../src/react/date-picker";

test("the calendar lays out a month, keeps to its bounds and moves by keyboard", () => {
  const picked: string[] = [];
  const host = mount(<GlassCalendar defaultValue="2026-12-22" locale="en-GB" weekStart={1} min="2026-12-05"
    onValueChange={d => picked.push(d)} />);
  const days = () => [...host.querySelectorAll<HTMLButtonElement>("td>button")];
  expect(days().map(d => d.textContent).slice(0, 3)).toEqual(["30", "1", "2"]);
  expect(days()).toHaveLength(42);
  expect(days()[4]!.disabled).toBe(true);
  expect(host.querySelector("[aria-pressed=true]")!.textContent).toBe("22");
  key(host.querySelector("table")!, "PageDown");
  expect(host.querySelector("strong")!.textContent).toBe("January 2027");
  expect(document.activeElement!.textContent).toBe("22");
  key(host.querySelector("table")!, "ArrowDown");
  act(() => (document.activeElement as HTMLElement).click());
  expect(picked).toEqual(["2027-01-29"]);
});

test("date arrows step a day over a month's end and stop at the limit", () => {
  const values: string[] = [];
  const host = mount(<GlassDatePicker aria-label="Day" defaultValue="2024-02-28" max="2024-03-01" onValueChange={v => values.push(v)} />);
  const [later] = host.querySelectorAll<HTMLButtonElement>("[data-lg-arrows]>button");
  for (let i = 0; i < 4; i++) act(() => later!.click());
  expect(values).toEqual(["2024-02-29", "2024-03-01"]);
});
