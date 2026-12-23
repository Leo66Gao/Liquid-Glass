// @vitest-environment jsdom
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, expect, test, vi } from "vite-plus/test";
import { GlassMenu, GlassMenuItem, GlassMenuPopup, GlassMenuTrigger } from "../src/react/menu";
import { GlassSelect, GlassSelectOption, GlassSelectPopup, GlassSelectTrigger } from "../src/react/select";

let mac = false;
beforeAll(() => {
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    // Reduced motion always; a mouse only when the test asks for a Mac.
    matchMedia: (query: string) => ({
      get matches() {
        return /reduced-motion/.test(query) || (mac && /hover|pointer/.test(query));
      },
      addEventListener() {},
      removeEventListener() {},
    }),
    ResizeObserver: class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  });
  Object.assign(Element.prototype, { getAnimations: () => [] });
});

let root: ReturnType<typeof createRoot> | null = null;
/** What the finger is over. */
let under: Element | null = null;
beforeEach(() => {
  vi.useFakeTimers();
  document.elementFromPoint = () => under;
});
afterEach(() => {
  act(() => root?.unmount());
  root = null;
  under = null;
  mac = false;
  vi.useRealTimers();
  document.body.replaceChildren();
});

function mount(children: ReactNode) {
  root = createRoot(document.body.appendChild(document.createElement("div")));
  act(() => root!.render(children));
}

const chosen = vi.fn();
const menu = (
  <GlassMenu>
    <GlassMenuTrigger>Options</GlassMenuTrigger>
    <GlassMenuPopup>
      <GlassMenuItem onSelect={() => chosen("open")}>Open</GlassMenuItem>
      <GlassMenuItem onSelect={() => chosen("rename")}>Rename</GlassMenuItem>
      <GlassMenuItem disabled onSelect={() => chosen("locked")}>Locked</GlassMenuItem>
    </GlassMenuPopup>
  </GlassMenu>
);
const button = () => document.querySelector<HTMLElement>("[data-lg-button]")!;
const open = () => button().getAttribute("aria-expanded") === "true";
const row = (index: number) => document.querySelectorAll<HTMLElement>("[data-lg-menu-item]")[index]!;
const lit = () => document.querySelector("[data-lg-menu-active]")?.textContent ?? null;

function touch(type: string, x: number, y: number, target: Element = button()) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y });
  Object.defineProperties(event, { pointerId: { value: 7 }, pointerType: { value: "touch" } });
  act(() => void target.dispatchEvent(event));
}
const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

beforeEach(() => chosen.mockClear());

test("a held finger opens the menu, slides to a row and chooses it on release", () => {
  mount(menu);
  touch("pointerdown", 0, 0);
  expect(open()).toBe(false);
  wait(160);
  expect(open()).toBe(true);
  under = row(1);
  touch("pointermove", 0, 60);
  expect(lit()).toBe("Rename");
  touch("pointerup", 0, 60);
  expect(chosen.mock.calls).toEqual([["rename"]]);
  expect(open()).toBe(false);
});

test("letting go in place, off the menu or on a disabled row leaves it open", () => {
  for (const [target, y] of [[0, 0], [null, 300], [2, 90]] as const) {
    mount(menu);
    touch("pointerdown", 0, 0);
    wait(160);
    under = target === null ? document.body : row(target);
    touch("pointermove", 0, y);
    expect(lit()).toBe(null);
    touch("pointerup", 0, y);
    expect(open()).toBe(true);
    act(() => root?.unmount());
    root = null;
    document.body.replaceChildren();
  }
  expect(chosen).not.toHaveBeenCalled();
});

test("a quick tap, or sliding off the button first, doesn't open it by holding", () => {
  mount(menu);
  touch("pointerdown", 0, 0);
  touch("pointerup", 0, 0);
  wait(500);
  expect(open()).toBe(false);
  touch("pointerdown", 0, 0);
  touch("pointermove", 0, 80);
  wait(500);
  expect(open()).toBe(false);
});

test("a Mac's menu waits for the click", () => {
  mac = true;
  mount(menu);
  touch("pointerdown", 0, 0);
  wait(500);
  expect(open()).toBe(false);
});

test("a select takes the same gesture", () => {
  const change = vi.fn();
  mount(
    <GlassSelect defaultValue="a" onValueChange={change}>
      <GlassSelectTrigger aria-label="Fruit" />
      <GlassSelectPopup>
        <GlassSelectOption value="a">Apple</GlassSelectOption>
        <GlassSelectOption value="b">Pear</GlassSelectOption>
      </GlassSelectPopup>
    </GlassSelect>,
  );
  touch("pointerdown", 0, 0);
  wait(160);
  under = row(1);
  touch("pointermove", 0, 60);
  touch("pointerup", 0, 60);
  expect(change).toHaveBeenCalledWith("b");
});
