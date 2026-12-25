import { expect, test } from "vite-plus/test";
import type { Shape, SurfaceFrame } from "../src/protocol";
import { arrangeShapes } from "../src/render/glass";
import { samePlaces } from "../src/react/group";
import { deliveredBox, keepRoom, type KeptRoom } from "../src/scene/surface";

const view = { width: 1280, height: 800 };

test("a group's picture keeps its size while its members move apart and back", () => {
  let kept: KeptRoom | null = null;
  const lengths = new Set<number>();
  for (let step = 0; step <= 240; step += 1) {
    const width = 325 + 60 - 60 * Math.cos(step / 20);
    kept = keepRoom(kept, { width, height: 196 }, view, 4096);
    expect(kept!.length).toBeGreaterThanOrEqual(width);
    lengths.add(kept!.length);
  }
  expect(lengths.size).toBe(1);
});

test("a tall group gets its room below, and a group that outgrows its room gets more", () => {
  const tall = keepRoom(null, { width: 200, height: 420 }, view, 4096)!;
  expect(tall.axis).toBe("height");
  const more = keepRoom(tall, { width: 200, height: tall.length + 1 }, view, 4096)!;
  expect(more.axis).toBe("height");
  expect(more.length).toBeGreaterThan(tall.length);
});

test("there is no room past the largest canvas", () => {
  expect(keepRoom(null, { width: 4000, height: 196 }, view, 4096)).toBe(null);
});

test("a cropped canvas isn't taken for one that waits for its first picture", () => {
  const canvas = { width: 1408, height: 392, style: { width: "361px", height: "196px" } } as unknown as HTMLCanvasElement;
  const boxes = [{ pixels: { width: 1920, height: 392 }, frame: 4 }];
  expect(deliveredBox(canvas, boxes, 9, 2, { width: 1408, height: 392 })).toBe(-1);
});

test("a group is at rest once the picture shows its members where they are", () => {
  const at = (...xs: number[]) => new Map(xs.map((x, id) => [id, { x, y: 10 }]));
  expect(samePlaces(at(20, 90), at(20, 90))).toBe(true);
  expect(samePlaces(at(10, 100), at(20, 90))).toBe(false);
  expect(samePlaces(at(20, 90), at(20))).toBe(false);
});

test("overlapping capsules join straight, without standing out at the joint", () => {
  for (const height of [28, 44])
    for (const overlap of [0, 4, 10, 16, 24]) {
      const r = height / 2;
      const piece = (x: number) =>
        ({ role: "body", rect: { x, y: 0, width: 60, height }, radii: [r, r, r, r], alpha: 1, merge: 96, containerSpacing: 40, lift: 0, magnify: 1, tint: null, light: 0 }) as Shape;
      const set = arrangeShapes({ shapes: [piece(0), piece(60 - overlap), piece(120 - 2 * overlap)] } as unknown as SurfaceFrame);
      const dent = Math.hypot(r - overlap / 2, r) - r;
      for (const merge of set.merge.slice(1)) {
        const past = merge / 4 - dent;
        expect(past).toBeLessThan(1e-6);
        if (overlap >= 10) expect(past).toBeGreaterThan(-0.05);
      }
    }
});
