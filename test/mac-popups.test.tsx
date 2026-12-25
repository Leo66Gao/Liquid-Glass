// @vitest-environment jsdom
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, expect, test } from "vite-plus/test";
import {
  GlassMenu,
  GlassMenuItem,
  GlassMenuPopup,
  GlassMenuSubmenu,
  GlassMenuSubmenuPopup,
  GlassMenuSubmenuTrigger,
  GlassMenuTrigger,
} from "../src/react/menu";
import { GlassSelect, GlassSelectOption, GlassSelectPopup, GlassSelectTrigger } from "../src/react/select";

// Where pop-ups go under a mouse, from photographs of macOS 27.3. The window is 1024 x 768 and
// every panel 180 x 120.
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
  const size = (name: string, value: number, of: string) =>
    Object.defineProperty(HTMLElement.prototype, name, {
      configurable: true,
      get(this: HTMLElement) {
        return this.matches(of) ? value : 0;
      },
    });
  size("offsetWidth", 180, "[data-lg-menu-popup]");
  size("scrollHeight", 120, "[data-lg-menu-content]");
});

let root: ReturnType<typeof createRoot> | null = null;
afterEach(() => {
  act(() => root?.unmount());
  root = null;
  document.body.replaceChildren();
});

/** Puts a 100 x 36 trigger at `x`, `y`. */
const at = (x: number, y: number) => (node: HTMLElement | null) => {
  if (node) node.getBoundingClientRect = () => new DOMRect(x, y, 100, 36);
};
const show = (children: ReactNode) => {
  const host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  act(() => root!.render(children));
};
const place = () => {
  const { left, top } = document.querySelector<HTMLElement>("[data-lg-menu-popup]")!.style;
  return [left, top];
};

test.each([
  { name: "below its button", x: 200, y: 100, expected: ["195px", "139px"] },
  { name: "touching it from above without room below", x: 200, y: 700, expected: ["195px", "580px"] },
  { name: "inside the window", x: 920, y: 100, expected: ["838px", "139px"] },
])("a menu opens $name", ({ x, y, expected }) => {
  show(
    <GlassMenu defaultOpen>
      <GlassMenuTrigger ref={at(x, y)}>More</GlassMenuTrigger>
      <GlassMenuPopup>
        <GlassMenuItem>Copy</GlassMenuItem>
      </GlassMenuPopup>
    </GlassMenu>,
  );
  expect(place()).toEqual(expected);
});

test.each([
  // jsdom puts the chosen row's middle at the top of the list.
  { name: "with the chosen row on its button", y: 100, expected: ["195px", "118px"] },
  { name: "above it without room below", y: 700, expected: ["195px", "580px"] },
])("a select's list opens $name", ({ y, expected }) => {
  show(
    <GlassSelect defaultValue="a" defaultOpen>
      <GlassSelectTrigger aria-label="Fruit" ref={at(200, y)} />
      <GlassSelectPopup>
        <GlassSelectOption value="a">Apple</GlassSelectOption>
      </GlassSelectPopup>
    </GlassSelect>,
  );
  expect(place()).toEqual(expected);
});

test("a submenu opens beside its menu, which stays as it was", () => {
  show(
    <GlassMenu defaultOpen>
      <GlassMenuTrigger ref={at(200, 100)}>More</GlassMenuTrigger>
      <GlassMenuPopup>
        <GlassMenuSubmenu>
          <GlassMenuSubmenuTrigger>Share</GlassMenuSubmenuTrigger>
          <GlassMenuSubmenuPopup>
            <GlassMenuItem>Copy link</GlassMenuItem>
          </GlassMenuSubmenuPopup>
        </GlassMenuSubmenu>
      </GlassMenuPopup>
    </GlassMenu>,
  );
  const [menu] = document.querySelectorAll<HTMLElement>("[data-lg-menu-popup]");
  menu!.getBoundingClientRect = () => new DOMRect(195, 139, 180, 120);
  act(() => document.querySelector<HTMLElement>("[data-lg-menu-popup] [aria-haspopup]")!.click());
  const panels = document.querySelectorAll<HTMLElement>("[data-lg-menu-popup]");
  expect(panels).toHaveLength(2);
  expect(panels[1]!.style.left).toBe("370px");
  expect(panels[1]!.dataset.side).toBe("right");
});
