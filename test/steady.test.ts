import { expect, test } from "vite-plus/test";
import { createSteady } from "../src/motion/steady";

/** The steps a thumb takes at 120 frames a second, with a sample every `every` frames. */
const steps = (every: number, count = 24) => {
  const steady = createSteady();
  let last = steady.advance(0, 1 / 120);
  return Array.from({ length: count }, (_, frame) => {
    const at = steady.advance(Math.floor((frame + 1) / every) * every, 1 / 120);
    const step = at - last;
    last = at;
    return step;
  });
};

test("a mouse slower than the screen still moves the thumb on every frame", () => {
  for (const step of steps(2).slice(4)) expect(step).toBeCloseTo(1);
  for (const step of steps(4).slice(8)) expect(step).toBeCloseTo(1);
});

test("samples on every frame are followed without delay", () => {
  const steady = createSteady();
  steady.advance(0, 1 / 60);
  for (const x of [3, 9, 4, 20]) expect(steady.advance(x, 1 / 60)).toBe(x);
  expect(steady.moving).toBe(false);
});

test("the first step after a rest is taken at once, and it always arrives", () => {
  const steady = createSteady();
  steady.advance(0, 1 / 120);
  for (let i = 0; i < 30; i++) steady.advance(0, 1 / 120);
  expect(steady.advance(5, 1 / 120)).toBe(5);
  for (let i = 0; i < 3; i++) steady.advance(5, 1 / 120);
  steady.advance(9, 1 / 120);
  let at = 0;
  for (let i = 0; i < 6; i++) at = steady.advance(9, 1 / 120);
  expect(at).toBe(9);
  expect(steady.moving).toBe(false);
});
