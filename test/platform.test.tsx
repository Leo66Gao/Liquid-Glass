// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, test, vi } from "vite-plus/test";
import { GlassNotificationStack } from "../src/react";
import { macLike } from "../src/react/hooks";
import type { GlassScene } from "../src/scene/scene";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

test("the scene's platform decides over the pointer", () => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("pointer:fine") }));
  expect(macLike(null)).toBe(true);
  expect(macLike({ platform: "ios" } as GlassScene)).toBe(false);
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  expect(macLike(null)).toBe(false);
  expect(macLike({ platform: "mac" } as GlassScene)).toBe(true);
});

test("a notification shows its time and leaves the list only after its way out", () => {
  let time = 0;
  const frames = new Map<number, FrameRequestCallback>();
  let id = 0;
  vi.spyOn(performance, "now").mockImplementation(() => time);
  vi.stubGlobal("requestAnimationFrame", (f: FrameRequestCallback) => (frames.set(++id, f), id));
  vi.stubGlobal("cancelAnimationFrame", (n: number) => void frames.delete(n));
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  const step = (ms: number) => act(() => {
    time += ms;
    const batch = [...frames.values()];
    frames.clear();
    batch.forEach((f) => f(time));
  });
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);
  const gone = vi.fn();
  act(() => root.render(<GlassNotificationStack items={[{ id: "a", title: "Hi", time: "now", onDismiss: gone }]} />));
  const card = host.querySelector<HTMLElement>("[data-lg-notification]")!;
  expect(card.querySelector("time")?.textContent).toBe("now");
  card.setAttribute("data-lg-entered", "");
  for (let i = 0; i < 300; i++) step(10);
  expect(card.style.transform).toBe("");
  act(() => card.querySelector("button")!.click());
  step(50);
  expect(gone).not.toHaveBeenCalled();
  expect(card.style.transform).toContain("translate3d");
  for (let i = 0; i < 300; i++) step(10);
  expect(gone).toHaveBeenCalledTimes(1);
  act(() => root.unmount());
});
