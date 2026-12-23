// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, test, vi } from "vite-plus/test";
import { GlassNotificationStack } from "../src/react/notification";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

test("a notification under a mouse slides off before its owner hears of it", () => {
  const media = window.matchMedia;
  const frames: FrameRequestCallback[] = [];
  let now = 0;
  const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation((f) => frames.push(f));
  const clock = vi.spyOn(performance, "now").mockImplementation(() => now);
  window.matchMedia = ((query: string) => ({
    matches: query.includes("pointer:fine"), addEventListener() {}, removeEventListener() {},
  })) as unknown as typeof window.matchMedia;
  const step = (n: number) => {
    for (let i = 0; i < n; i++) {
      now += 1000 / 60;
      act(() => frames.splice(0).forEach((f) => f(now)));
    }
  };
  try {
    const gone = vi.fn();
    const host = document.body.appendChild(document.createElement("div"));
    const root = createRoot(host);
    act(() => root.render(<GlassNotificationStack items={[{ id: "n", title: "Rain", onDismiss: gone }]} />));
    const node = host.querySelector<HTMLElement>("#n")!;
    expect(node.style.transform).toBe("translate3d(16px, 0px, 0px)");
    node.setAttribute("data-lg-entered", "");
    step(60);
    expect(node.style.transform).toBe("");
    expect(node.style.opacity).toBe("");
    act(() => node.querySelector<HTMLButtonElement>("button")!.click());
    step(4);
    expect(gone).not.toHaveBeenCalled();
    expect(Number(node.style.opacity)).toBeLessThan(1);
    step(60);
    expect(gone).toHaveBeenCalledOnce();
  } finally {
    window.matchMedia = media;
    raf.mockRestore();
    clock.mockRestore();
  }
});
