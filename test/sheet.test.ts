import { expect, test } from "vite-plus/test";
import { sheetStops, nearestStop } from "../src/react/sheet";
test("sheet stops are sorted, bounded and unique", () => {
  expect(sheetStops([1,.5,-1,0,2,.5,NaN])).toEqual([.5,1]);
  expect(sheetStops([])).toEqual([.5,1]);
});
test("a sheet can reverse before release", () => {
  expect(nearestStop([.25,.5,1],.76)).toBe(1);
  expect(nearestStop([.25,.5,1],.74)).toBe(.5);
});

import { createSpring, springTo, stepSpring } from "../src/core/spring";
import { SHEET } from "../src/react/dialog";

test("interrupted sheet motion preserves position and velocity at 60, 90 and 120 Hz", () => {
  const traces = [60, 90, 120].map(hz => {
    const spring = createSpring(.5);
    springTo(spring, 1, SHEET);
    for (let i = 0; i < hz / 10; i++) stepSpring(spring, 1 / hz);
    const { value, velocity } = spring;
    expect(velocity).toBeGreaterThan(0);
    springTo(spring, .5, SHEET);
    expect([spring.value, spring.velocity]).toEqual([value, velocity]);
    for (let i = 0; i < hz / 10; i++) stepSpring(spring, 1 / hz);
    const returning = spring.value;
    expect(spring.velocity).toBeLessThan(0);
    for (let i = 0; i < hz; i++) stepSpring(spring, 1 / hz);
    expect(spring.value).toBe(.5);
    expect(spring.active).toBe(false);
    return returning;
  });
  for (const value of traces) expect(value).toBeCloseTo(traces[0], 10);
});

test("a sheet follows UIKit's recorded opening", () => {
  // ms after the first frame, and the top edge in points, from 703.5 down to 337.
  const apple = [[17, 680.6], [50, 602.8], [84, 524.7], [117, 462.6], [150, 418.1], [200, 377.6], [250, 356.4], [300, 346]];
  const spring = createSpring(703.5);
  springTo(spring, 337, SHEET);
  let at = 0;
  for (const [ms, top] of apple) {
    stepSpring(spring, (ms! + 5 - at) / 1000);
    at = ms! + 5;
    expect(Math.abs(spring.value - top!)).toBeLessThan(5);
  }
});
