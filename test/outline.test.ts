import { expect, test } from "vite-plus/test";
import { outlineField } from "../src/render/outline";

test("an outline's field measures from its edge, in px, and points outward", () => {
  // A bar 20 texels wide in a 60 x 80 grid, two texels to a px.
  const columns = 60, rows = 80;
  const alpha = new Uint8Array(columns * rows);
  for (let y = 0; y < rows; y += 1) for (let x = 20; x < 40; x += 1) alpha[y * columns + x] = 255;
  const { texels, stem } = outlineField({ id: 1, rect: { x: 0, y: 0, width: 30, height: 40 }, columns, rows, alpha });
  const at = (x: number) => [...texels.subarray((40 * columns + x) * 4, (40 * columns + x) * 4 + 3)];
  expect(at(10)[0]).toBeCloseTo(4.75, 0);
  expect(at(29)[0]).toBeCloseTo(-4.75, 0);
  expect(at(23)[1]).toBeCloseTo(-1, 1);
  expect(at(36)[1]).toBeCloseTo(1, 1);
  expect(at(36)[2]).toBeCloseTo(0, 5);
  expect(stem).toBeGreaterThan(3.5);
  expect(stem).toBeLessThan(6.5);
});
