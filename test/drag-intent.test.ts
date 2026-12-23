import { expect, test } from "vite-plus/test";
import { createLensMachine } from "../src/motion/lens";

const layout = (disabled?: boolean[], rtl = false) => ({
  bar: { x: 0, y: 0, width: 300, height: 40 },
  segments: (rtl ? [200, 100, 0] : [0, 100, 200]).map((x) => ({ x, y: 2, width: 100, height: 36 })),
  disabled,
  dpr: 2,
});
/** Drag from x to x over `ms`, then let go. */
function drag(selected: number, from: number, to: number, ms = 200, o: { disabled?: boolean[]; rtl?: boolean; via?: number } = {}) {
  const at = layout(o.disabled, o.rtl);
  const m = createLensMachine(at, selected, { profile: "tabBar" });
  const index = at.segments.findIndex((s) => from >= s.x && from < s.x + 100);
  m.press(index, { x: from, y: 20 }, 0);
  const stops = o.via === undefined ? [from, to] : [from, o.via, to];
  for (let leg = 1; leg < stops.length; leg += 1)
    for (let i = 1; i <= 10; i += 1)
      m.move({ x: stops[leg - 1]! + ((stops[leg]! - stops[leg - 1]!) * i) / 10, y: 20 }, (leg - 1 + i / 10) * ms);
  return m.release(true, (stops.length - 1) * ms);
}

test("a short pull goes to the next segment, slow or fast", () => {
  for (const ms of [10, 200, 2000]) {
    expect(drag(0, 50, 65, ms)).toBe(1);
    expect(drag(2, 250, 235, ms)).toBe(1);
    expect(drag(0, 250, 235, ms, { rtl: true })).toBe(1);
  }
});
test("a wobble is still a tap", () => {
  expect(drag(0, 50, 57)).toBe(0);
  expect(drag(0, 150, 157)).toBe(1);
  expect(drag(0, 195, 203, 20)).not.toBe(0);
});
test("past the end is the last one, and at the end there is nothing further", () => {
  expect(drag(0, 50, 900)).toBe(2);
  expect(drag(2, 250, 280)).toBe(2);
});
test("a fast drag reaches just ahead of the pointer, a slow one lands under it", () => {
  expect(drag(0, 50, 185, 100)).toBe(2);
  expect(drag(0, 50, 185, 2000)).toBe(1);
  expect(drag(0, 50, 150, 60)).toBe(1);
});
test("dragging out and slowly back keeps the first one", () => {
  expect(drag(0, 50, 62, 1000, { via: 180 })).toBe(0);
});
test("a disabled segment is passed over, or stopped short of", () => {
  expect(drag(0, 50, 70, 200, { disabled: [false, true, false] })).toBe(2);
  expect(drag(0, 50, 260, 2000, { disabled: [false, false, true] })).toBe(1);
});
