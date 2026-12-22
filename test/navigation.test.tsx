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
