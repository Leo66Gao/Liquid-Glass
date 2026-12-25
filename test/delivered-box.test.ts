import { expect, test } from "vite-plus/test";
import { deliveredBox } from "../src/scene/surface";

/** A canvas 250 px wide on the page at 3x, showing a picture of the given size. */
const showing = (width: number, height: number) =>
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  ({ width, height, style: { width: "250px", height: "70px" } }) as unknown as HTMLCanvasElement;
/** The boxes of a bar that grows by 10 px a frame. */
const boxes = [260, 270, 280].map((width, i) => ({
  pixels: { width: width * 3, height: 210 },
  frame: 11 + i,
}));

test("a canvas takes the box of the size its picture has", () => {
  expect(deliveredBox(showing(810, 210), boxes, 13, 3)).toBe(1);
  // Still the old one: the worker is done with the next, but it isn't on the page yet.
  expect(deliveredBox(showing(750, 210), boxes, 13, 3)).toBe(-1);
});

test("a picture larger than any box is told by its frame, not left in the old box", () => {
  expect(deliveredBox(showing(1863, 420), boxes, 10, 3)).toBe(-1);
  expect(deliveredBox(showing(1863, 420), boxes, 12, 3)).toBe(1);
  expect(deliveredBox(showing(1863, 420), boxes, 40, 3)).toBe(2);
});

test("a picture asked for earlier never goes into a newer box, even of the same shape", () => {
  const small = [{ pixels: { width: 201, height: 201 }, frame: 20 }];
  const wide = { width: 650, height: 650 };
  // A round button, just let go: its picture still has room to stretch, though the frame is out.
  expect(deliveredBox(showing(650, 650), small, 25, 3, null, [wide, small[0]!.pixels])).toBe(-1);
  expect(deliveredBox(showing(201, 201), small, 25, 3, null, [wide, small[0]!.pixels])).toBe(0);
});

test("a picture drawn coarser as it moves is told from one for another size", () => {
  const wide = { width: 1121, height: 557 };
  const small = { width: 791, height: 184 };
  const boxOf = (pixels: typeof wide) => [{ pixels, frame: 57 }];
  expect(deliveredBox(showing(854, 424), boxOf(small), 57, 2.625, null, [wide, small])).toBe(-1);
  expect(deliveredBox(showing(854, 424), boxOf(wide), 57, 2.625, null, [small, wide])).toBe(0);
});
