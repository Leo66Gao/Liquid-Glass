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

test("the button under the stack glides up when a notification goes", () => {
  const frames: FrameRequestCallback[] = [];
  let now = 0;
  const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation((f) => frames.push(f));
  // Rows are 70 px apart, as laid out: jsdom has no layout.
  const top = vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(function (this: HTMLElement) {
    const rows = [...this.closest("[data-lg-notifications]")!.querySelectorAll("[data-lg-notification],[aria-expanded]")];
    return rows.indexOf(this) * 70;
  });
  try {
    const host = document.body.appendChild(document.createElement("div"));
    const root = createRoot(host);
    const show = (ids: string[]) =>
      act(() => root.render(<GlassNotificationStack defaultExpanded items={ids.map((id) => ({ id, title: id }))} />));
    show(["a", "b", "c"]);
    const button = host.querySelector<HTMLElement>("[aria-expanded]")!;
    expect(button.style.translate).toBe("");
    show(["a", "c"]);
    expect(Number.parseFloat(button.style.translate.split(" ")[1]!)).toBe(70);
    let last = 70;
    for (let i = 0; i < 60; i++) {
      now += 1000 / 60;
      act(() => frames.splice(0).forEach((f) => f(now)));
      const at = Number.parseFloat(button.style.translate.split(" ")[1] ?? "0");
      expect(at).toBeLessThanOrEqual(last);
      last = at;
    }
    expect(button.style.translate).toBe("");
    act(() => root.unmount());
  } finally {
    raf.mockRestore();
    top.mockRestore();
  }
});

test("deleting, unfolding and folding move everything at once", () => {
  const frames: FrameRequestCallback[] = [];
  let now = 0;
  const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation((f) => frames.push(f));
  const clock = vi.spyOn(performance, "now").mockImplementation(() => now);
  // Rows are 70 px apart, and one out of the layout takes no room.
  const top = vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(function (this: HTMLElement) {
    const rows = [...(this.closest("[data-lg-notifications]")?.querySelectorAll<HTMLElement>("[data-lg-notification],[aria-expanded]") ?? [])];
    return Math.max(0, rows.filter((row) => row.style.position !== "absolute").indexOf(this)) * 70;
  });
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
    act(() => root.render(<GlassNotificationStack defaultExpanded
      items={["a", "b", "c"].map((id) => ({ id, title: id, onDismiss: () => gone(id) }))} />));
    step(90);
    const button = host.querySelector<HTMLElement>("[aria-expanded]")!;
    const shift = (el: HTMLElement) => Number.parseFloat(el.style.translate.split(" ")[1] ?? "0");
    const close = (id: string) => act(() => host.querySelector<HTMLButtonElement>(`#${id} button`)!.click());

    close("b");
    expect(gone).not.toHaveBeenCalled();
    expect(host.querySelector<HTMLElement>("#b")!.style.position).toBe("absolute");
    expect(shift(button)).toBe(70);
    step(6);
    expect(shift(button)).toBeLessThan(50);
    expect(shift(host.querySelector("#c")!)).toBeLessThan(50);
    step(90);
    expect(gone).toHaveBeenCalledExactlyOnceWith("b");
    expect(host.querySelector("#b")).toBeNull();

    act(() => button.click());
    expect(host.querySelector("#c")).not.toBeNull();
    step(90);
    expect(host.querySelector("#c")).toBeNull();
    expect(button.textContent).toBe("Show 1 more");

    act(() => button.click());
    close("a");
    expect(host.querySelector("[aria-expanded]")).not.toBeNull();
    step(90);
    expect(host.querySelector("[aria-expanded]")).toBeNull();
    expect(host.querySelector<HTMLElement>("#c")!.style.position).toBe("");
    act(() => root.unmount());
  } finally {
    raf.mockRestore();
    clock.mockRestore();
    top.mockRestore();
  }
});
