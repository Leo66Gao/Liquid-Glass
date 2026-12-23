// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, test, vi } from "vite-plus/test";
import { GlassDialog, GlassDialogPopup, GlassDialogTrigger } from "../src/react/dialog";

Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  matchMedia: (query: string) => ({ matches: query.includes("pointer:fine") }),
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
});
Object.assign(Element.prototype, { getAnimations: () => [] });

test("under a mouse an alert grows from 90%, passes full size a little and leaves smaller", () => {
  let now = 0;
  const waiting: FrameRequestCallback[] = [];
  const clock = vi.spyOn(performance, "now").mockImplementation(() => now);
  const frames = vi.spyOn(globalThis, "requestAnimationFrame").mockImplementation((run) => waiting.push(run));
  try {
    const run = () => {
      const sizes: number[] = [];
      for (let i = 0; i < 40; i += 1) {
        const popup = document.querySelector<HTMLElement>("[data-lg-dialog-popup]");
        const size = popup?.style.transform.match(/scale\((.+?)\)/);
        if (size) sizes.push(Number(size[1]));
        now += 1000 / 60;
        act(() => waiting.splice(0).forEach((frame) => frame(now)));
      }
      return sizes;
    };
    const host = document.body.appendChild(document.createElement("div"));
    const root = createRoot(host);
    act(() =>
      root.render(
        <GlassDialog>
          <GlassDialogTrigger>Delete</GlassDialogTrigger>
          <GlassDialogPopup aria-label="Delete?" />
        </GlassDialog>,
      ),
    );
    act(() => host.querySelector("button")!.click());
    const opening = run();
    expect(opening[0]).toBeCloseTo(0.9, 2);
    expect(Math.max(...opening)).toBeGreaterThan(1.004);
    expect(Math.max(...opening)).toBeLessThan(1.03);
    act(() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
    const leaving = run();
    expect(Math.min(...leaving)).toBeGreaterThan(0.91);
    expect(Math.min(...leaving)).toBeLessThan(0.95);
    expect(document.querySelector("[data-lg-dialog-popup]")).toBeNull();
  } finally {
    clock.mockRestore();
    frames.mockRestore();
  }
});
