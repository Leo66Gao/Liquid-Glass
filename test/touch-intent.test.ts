import { afterEach, expect, test, vi } from "vite-plus/test";
import { Frames, VIEWPORT } from "../src/capture/frames";
import { touchIntent } from "../src/scene/touch-intent";

afterEach(() => vi.unstubAllGlobals());

test("a quick vertical swipe scrolls the page", () => {
  expect(touchIntent(0, -20, 40)).toBe("scroll");
  expect(touchIntent(6, 20, 40)).toBe("scroll");
});
test("sideways, slanted and held drags stay with the control", () => {
  expect(touchIntent(20, 0, 40)).toBe("drag");
  expect(touchIntent(-15, 18, 40)).toBe("drag");
  expect(touchIntent(0, 20, 400)).toBe("drag");
});
test("nothing is decided before the finger moves", () => {
  expect(touchIntent(1, 2, 40)).toBeNull();
});

test("a sticky box keeps its captured place, and its scroller says how far it slid", () => {
  vi.stubGlobal("scrollX", 0);
  vi.stubGlobal("scrollY", 0);
  // 100 px down the page, stuck to the window's top once that is reached.
  const box = { isConnected: true, getBoundingClientRect: () => ({ left: 10, top: Math.max(0, 100 - scrollY), width: 50, height: 20 }) } as unknown as Element;
  const frames = new Frames();
  const id = frames.pin(box, VIEWPORT);
  const place = () => {
    frames.begin();
    return frames.normalise(box.getBoundingClientRect(), id);
  };
  const slid = () => {
    const all = frames.deltas();
    for (let at = 0; at < all.length; at += 3) if (all[at] === id) return all[at + 2];
  };
  const home = place();
  expect(home).toEqual({ x: 10, y: 100, width: 50, height: 20 });
  vi.stubGlobal("scrollY", 60);
  expect(place()).toEqual(home);
  expect(slid()).toBe(0);
  vi.stubGlobal("scrollY", 250);
  expect(place()).toEqual(home);
  expect(slid()).toBe(-150);
  frames.unpin(box);
  expect(frames.isPinned(id)).toBe(false);
});
