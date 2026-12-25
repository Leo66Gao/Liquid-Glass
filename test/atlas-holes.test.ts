import { expect, test } from "vitest";
import { Atlas } from "../src/render/atlas";
import type { GL } from "../src/render/gl";

test("photos scrolling past take the places of those that left, and nothing is uploaded again", () => {
  let uploads = 0;
  const calls: Record<string, unknown> = {
    getParameter: () => 8192,
    createTexture: () => ({}),
    texSubImage2D: () => {
      uploads += 1;
    },
  };
  const gl = new Proxy(calls, { get: (target, key) => target[key as string] ?? (() => null) });
  const atlas = new Atlas(gl as unknown as GL);
  const photo = (width: number, height: number) => ({ width, height, close() {} }) as ImageBitmap;
  const pages = new Set<number>();
  for (let id = 0; id < 600; id += 1) {
    atlas.put(id, photo(420, 420));
    pages.add(atlas.get(id)!.page);
    if (id >= 30) atlas.release(id - 30);
  }
  expect(uploads).toBe(600);
  expect(pages.size).toBeLessThanOrEqual(3);
  // Those on screen never share a place.
  const places = Array.from({ length: 30 }, (_, k) => atlas.get(570 + k)!);
  expect(new Set(places.map(({ page, x, y }) => `${page}/${x}/${y}`)).size).toBe(30);
  // Another size never goes into a hole: what is left beside it would show at its edges.
  const hole = atlas.get(575)!;
  atlas.release(575);
  atlas.put(9999, photo(400, 400));
  const other = atlas.get(9999)!;
  expect([other.page, other.x, other.y]).not.toEqual([hole.page, hole.x, hole.y]);
});
