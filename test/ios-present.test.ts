import { afterEach, beforeEach, expect, test, vi } from "vite-plus/test";
import type { Material, Shape, SurfaceFrame } from "../src/protocol";
import { Renderer } from "../src/render/renderer";
import { recordingGl } from "./gl-stub";

/** How large placeholders are presented on iOS, and when glass under them redraws them. */

const material = (frost: number): Material => ({
  kind: "regular",
  appearance: "light",
  frost,
  bezel: 12,
  pull: 0.3,
  falloff: 2,
  dispersion: 0.2,
  sharp: 0.3,
  rimSharp: 0.2,
  lift: 0.1,
  gain: 1,
  curve: 0.1,
  saturation: 1.2,
  shine: 0.5,
  sheen: 0.3,
  hairline: 0.4,
  hairlineCap: 0.5,
  tint: null,
  dim: 0,
  shadow: null,
});

const body = (width: number, height: number, light = 0): Shape[] => [
  {
    role: "body",
    rect: { x: 0, y: 0, width, height },
    radii: [12, 12, 12, 12],
    lift: 0,
    magnify: 1,
    alpha: 1,
    merge: 0,
    tint: null,
    light,
  },
];

/** How long the GPU takes over a frame, and when it was given the last one. */
let gpuMs = 0;
let sentAt = 0;
let now = 1000;
beforeEach(() => {
  gpuMs = 0;
  now = 1000;
  vi.spyOn(performance, "now").mockImplementation(() => now);
});
afterEach(() => vi.restoreAllMocks());

function setup(ids: number[], ios = true, mobile = ios) {
  const presented: string[] = [];
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const canvas = {
    width: 256,
    height: 256,
    transferToImageBitmap: () => ({ size: `${canvas.width}x${canvas.height}`, close() {} }),
  } as unknown as OffscreenCanvas;
  const { gl } = recordingGl({
    getSyncParameter: () => (now - sentAt >= gpuMs ? gl.SIGNALED : 0),
    fenceSync: () => {
      sentAt = now;
      return {};
    },
  });
  const renderer = new Renderer(canvas, gl, ios, mobile);
  const placeholders = new Map<number, { width: number; height: number }>();
  for (const id of ids) {
    const contexts: Record<string, unknown> = {
      "2d": {
        globalCompositeOperation: "",
        clearRect() {},
        drawImage: () => presented.push(`${id} copied`),
      },
      bitmaprenderer: {
        transferFromImageBitmap: (bitmap: { size: string }) =>
          presented.push(`${id} handed over at ${bitmap.size}`),
      },
    };
    let kind = "";
    const placeholder = {
      width: 1,
      height: 1,
      // A canvas has one kind of context for life.
      getContext(asked: string) {
        kind ||= asked;
        return kind === asked ? contexts[asked] : null;
      },
    };
    placeholders.set(id, placeholder);
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    renderer.attach(id, placeholder as unknown as OffscreenCanvas);
  }
  let sequence = 0;
  let last = 0;
  /** Draws a frame and says what it presented. */
  const render = (surfaces: SurfaceFrame[], hold = false) => {
    sequence += 1;
    presented.length = 0;
    const timings = renderer.render(
      {
        type: "frame",
        sequence,
        time: now,
        viewport: { width: 400, height: 800, dpr: 3 },
        scroll: new Float32Array(0),
        surfaces,
        offscreen: [],
      },
      hold,
    );
    last = timings.pixels;
    return { presented: [...presented], held: timings.held };
  };
  const size = (id: number) => `${placeholders.get(id)?.width}x${placeholders.get(id)?.height}`;
  /** Placeholder px the last frame drew. */
  const pixels = () => last;
  return { render, renderer, presented, size, pixels };
}

const surface = (
  id: number,
  [x, y, width, height]: readonly [number, number, number, number],
  { frost = 0, light = 0, rank = id }: { frost?: number; light?: number; rank?: number } = {},
): SurfaceFrame => ({
  id,
  rank,
  screen: { x, y, width, height },
  size: { width, height },
  opacity: 1,
  bleed: [20, 20, 20, 20],
  labelsInGlass: false,
  material: materials[frost] ?? (materials[frost] = material(frost)),
  shapes: body(width, height, light),
});
const materials: Record<number, Material> = {};

test("on iOS a large placeholder is handed the canvas's pixels, small ones share a copy", () => {
  const { render } = setup([1, 2, 3]);
  const frame = [
    surface(1, [20, 20, 40, 30]),
    surface(2, [90, 20, 40, 30]),
    surface(3, [40, 300, 300, 200]),
  ];
  expect(render(frame).presented).toEqual([
    "1 copied",
    "2 copied",
    // (300 + 40) x (200 + 40) CSS px at 3x: exactly its own size, so nothing is scaled.
    "3 handed over at 1020x720",
  ]);
});

test("a held frame is drawn at once and shown all together when it is due", () => {
  const { render, renderer, presented } = setup([1, 2]);
  const frame = [surface(1, [20, 20, 40, 30]), surface(2, [40, 300, 300, 200])];
  expect(render(frame, true).presented).toEqual([]);
  renderer.present();
  expect(presented).toEqual(["1 copied", "2 handed over at 1020x720"]);
  // Nothing is left to show, and what one frame drew is not shown with the next.
  presented.length = 0;
  renderer.present();
  expect(presented).toEqual([]);
});

test("elsewhere every placeholder is copied", () => {
  const { render } = setup([1], false);
  expect(render([surface(1, [40, 300, 300, 200])]).presented).toEqual(["1 copied"]);
});

test("surfaces that move together share one canvas size, and get their own once still", () => {
  const { render } = setup([1, 2]);
  const panel = surface(1, [20, 400, 340, 300]);
  const button = (light: number) => surface(2, [20, 20, 200, 100], { light });
  // A canvas resized from one to the other would cost WebKit most of a frame, every frame.
  expect(render([panel, button(0)]).presented).toEqual([
    "1 handed over at 1140x1020",
    "2 handed over at 1140x1020",
  ]);
  now += 1000 / 120;
  const moving = render([panel, button(0.1)]);
  expect(moving.presented).toEqual(["2 handed over at 1140x1020"]);
  // The worker draws the last frame again when that is due.
  now += moving.held;
  const still = render([panel, button(0.1)]);
  expect(still).toEqual({ presented: ["2 handed over at 720x420"], held: 0 });
  now += 1000;
  expect(render([panel, button(0.1)]).presented).toEqual([]);
});

test("a frosted panel waits with changes under it that its blur hides, and no others", () => {
  const { render } = setup([1, 2, 3]);
  const frame = ({ light = 0, x = 150, panel = 0 }) => [
    surface(1, [x, 100, 60, 40], { light }),
    surface(2, [20, 120, 360, 200], { frost: 8, light: panel }),
    surface(3, [100, 150, 200, 100], { frost: 8 }),
  ];
  const drawn = (presented: string[]) => presented.map((p) => p[0]).sort();
  expect(render(frame({})).presented.length).toBe(3);
  let light = 0;
  for (let i = 0; i < 24; i += 1) {
    now += 1000 / 120;
    light += 0.01;
    const { presented, held } = render(frame({ light }));
    // Only the button under them, on every frame.
    expect(presented).toEqual(["1 copied"]);
    expect(held).toBeGreaterThan(0);
  }
  // The button is still now. What was left for later is drawn when it is due, one a frame.
  const turns: string[] = [];
  for (let i = 0; i < 4; i += 1) {
    const { presented, held } = render(frame({ light }));
    turns.push(...presented.map((p) => p[0]));
    if (!held) break;
    now += held;
  }
  // The smaller panel was drawn as large as the other: at rest it gets a canvas of its own size.
  expect(turns).toEqual(["2", "3", "3"]);
  expect(render(frame({ light })).presented).toEqual([]);
  // Half the blur is 4 px: a button that moves further shows through it at once.
  now += 8;
  // (The button itself, on an even page, looks the same wherever it is.)
  expect(drawn(render(frame({ light, x: 153 })).presented)).toEqual([]);
  now += 8;
  expect(drawn(render(frame({ light, x: 156 })).presented)).toEqual(["2", "3"]);
  // And a change of its own never waits.
  now += 8;
  expect(drawn(render(frame({ light, x: 157, panel: 0.1 })).presented)).toContain("2");
});

test("a control on a frosted panel waits with changes that the panel's blur hides", () => {
  const { render } = setup([1, 2, 3]);
  const frame = (x: number) => [
    surface(1, [x, 100, 60, 40]),
    surface(2, [20, 120, 360, 200], { frost: 8 }),
    surface(3, [100, 150, 200, 100], { frost: 2 }),
  ];
  const drawn = (presented: string[]) => presented.map((p) => p[0]).sort();
  render(frame(150));
  now += 8;
  // More than half the control's own blur, but it sees the button through the panel.
  expect(drawn(render(frame(153)).presented)).toEqual([]);
  now += 8;
  expect(drawn(render(frame(156)).presented)).toEqual(["2", "3"]);
});

test("an Android phone that falls behind draws moving glass at 2x, and sharp once it rests", () => {
  const { render, size } = setup([1, 2], false, true);
  const still = surface(2, [40, 20, 60, 30]);
  const moving = (x: number) => surface(1, [x, 300, 300, 200]);
  const run = (frames: number) => {
    const seen = new Set<string>();
    for (let index = 0; index < frames; index += 1) {
      now += 16;
      render([moving(20 + (index % 40)), still]);
      seen.add(size(1));
      expect(size(2)).toBe("300x210");
    }
    return seen;
  };
  // It keeps up: always sharp.
  gpuMs = 10;
  expect(run(40)).toEqual(new Set(["1020x720"]));
  // It doesn't. Only what moves is drawn with less.
  gpuMs = 60;
  expect(run(60)).toContain("680x480");
  expect(run(10)).toEqual(new Set(["680x480"]));
  // At rest the last frame is drawn again, sharp, and then nothing more.
  const last = [moving(29), still];
  const { held } = render(last);
  expect(held).toBeGreaterThan(0);
  now += held + 1;
  expect(render(last).presented).toEqual(["1 copied"]);
  expect(size(1)).toBe("1020x720");
  now += 50;
  expect(render(last).presented).toEqual([]);
});

test("the spare room of a canvas isn't drawn again when its surface changes size", () => {
  const { render, size, pixels } = setup([1], false);
  /** A canvas of 500 x 70 whatever the surface's width. */
  const roomy = (width: number): SurfaceFrame => ({
    ...surface(1, [20, 20, width, 30]),
    bleed: [20, 480 - width, 20, 20],
  });
  // Its first picture is all of the canvas, spare room and all.
  render([roomy(100)]);
  expect(pixels()).toBe(500 * 3 * 70 * 3);
  now += 16;
  expect(render([roomy(110)]).presented).toEqual(["1 copied"]);
  const grown = pixels();
  expect(size(1)).toBe("1500x210");
  // Past where the glass ends now, and ended before, nothing changed.
  expect(grown).toBeLessThan(160 * 3 * 70 * 3);
  now += 16;
  render([roomy(100)]);
  expect(pixels()).toBe(grown);
  now += 16;
  // A canvas of another size starts empty.
  render([{ ...roomy(100), bleed: [20, 40, 20, 20] }]);
  expect(pixels()).toBe(160 * 3 * 70 * 3);
});
