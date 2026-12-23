import { expect, test } from "vite-plus/test";
import { createPressMachine, pressShapes } from "../src/motion/press";

/** Runs a held press for a while and reads it `after` seconds past letting go. */
function pressed(width: number, height: number, after?: number) {
  const machine = createPressMachine();
  machine.size(width, height);
  machine.press({ x: width / 2, y: height / 2 }, true);
  let frame = machine.advance(1 / 120);
  if (after !== undefined) {
    machine.release();
    for (let t = 0; t < after - 1e-6; t += 1 / 240) frame = machine.advance(1 / 240);
  }
  return frame;
}

test("a mouse press is 3 px longer from its first frame at every size, as filmed on macOS", () => {
  for (const [w, h] of [[56, 21], [77.5, 36], [177, 36], [191, 97], [61, 61]] as const) {
    const { body, light, glow } = pressed(w, h);
    expect(Math.max(body.width, body.height) - Math.max(w, h)).toBeCloseTo(3, 5);
    expect(body.width / body.height).toBeCloseTo(w / h, 5);
    expect(body.x + body.width / 2).toBeCloseTo(w / 2, 5);
    expect(light).toBe(-1);
    expect(glow?.strength).toBeGreaterThan(0);
  }
});

test("the light fades on long pieces of glass", () => {
  // Share of the full light at the pointer, filmed on dark glass 40 pt high.
  for (const [width, share] of [[80, 1], [110, 1], [130, 0.95], [150, 0.38], [170, 0.1], [190, 0.1]] as const)
    expect(Math.abs(pressed(width, 40).glow!.strength - share)).toBeLessThan(0.08);
});

test("letting go drops the shade at once, then the size, then the light", () => {
  // Light left over: (face - rest) / (lit - rest) on gray 150.
  for (const [after, left] of [[0.082, 0.73], [0.132, 0.5], [0.18, 0.32], [0.28, 0.14]] as const) {
    const frame = pressed(77.5, 36, after);
    expect(frame.light).toBe(0);
    expect(Math.abs(frame.glow!.strength - left)).toBeLessThan(0.05);
  }
  expect(pressed(77.5, 36, 0.064).body.width - 77.5).toBeCloseTo(1.5, 0);
  expect(pressed(77.5, 36, 0.16).body.width - 77.5).toBeLessThan(0.3);
  expect(pressed(77.5, 36, 1.5)).toMatchObject({ scale: 1, moving: false, light: 0 });
});

test("the light follows the pointer and dims outside, and nothing stretches", () => {
  const machine = createPressMachine();
  machine.size(78, 36);
  machine.press({ x: 20, y: 18 }, true);
  expect(machine.advance(1 / 60).glow).toMatchObject({ x: 20, y: 18, strength: 1 });
  machine.move({ x: 60, y: 18 });
  const inside = machine.advance(1 / 60);
  expect(inside.glow).toMatchObject({ x: 60, strength: 1 });
  machine.move({ x: 39, y: 80 });
  let away = machine.advance(1 / 60);
  for (let i = 0; i < 60; i += 1) away = machine.advance(1 / 60);
  expect(away.light).toBe(0);
  expect(away.glow!.strength).toBeCloseTo(0.62, 2);
  expect(away.body).toEqual(inside.body);
  expect(pressShapes(away, [18, 18, 18, 18])[0]!.glow!.strength).toBeCloseTo(0.62, 2);
});

test("a toolbar's or panel's light comes without the shade, and touch has both", () => {
  const machine = createPressMachine();
  machine.size(80, 36);
  machine.press({ x: 40, y: 18 }, true, false);
  expect(machine.advance(1 / 60)).toMatchObject({ light: 0, glow: { strength: 1 } });
  machine.release();
  machine.press({ x: 40, y: 18 });
  const touch = machine.advance(1 / 60);
  expect(touch.light).toBeGreaterThan(0);
  expect(touch.glow).toEqual({ x: 40, y: 18, strength: touch.light });
});
