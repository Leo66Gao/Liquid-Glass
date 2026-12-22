import { expect, test } from "vite-plus/test";
import { tileSize, waterMasks } from "../examples/koi-pond/src/water";

test("the pond yields after each row and reuses the original light patterns for every season", () => {
  const rows = [...waterMasks()];
  expect(rows).toHaveLength(2 * tileSize);
  const tiles = rows.filter((row) => row !== null);
  // Sums of the original 8-bit alpha channels at times 23 and 31.
  expect(tiles.map((mask) => mask.reduce((sum, a) => sum + a, 0))).toEqual([3444863, 3184943]);
  expect(rows[tileSize - 1]).toBe(tiles[0]);
  expect(rows[2 * tileSize - 1]).toBe(tiles[1]);
});
