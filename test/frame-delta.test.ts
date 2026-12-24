import { expect, test } from "vite-plus/test";
import type { BoxItem, Clip, FrameUpdate, Material, Shape, SurfaceUpdate } from "../src/protocol";
import { Renderer } from "../src/render/renderer";
import { recordingGl } from "./gl-stub";

const material: Material = {
  kind: "regular",
  appearance: "light",
  frost: 0,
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
  shadow: { x: 0, y: 4, blur: 12, spread: 0, color: [0, 0, 0, 0.2] },
};

const shapes: Shape[] = [
  {
    role: "body",
    rect: { x: 0, y: 0, width: 100, height: 40 },
    radii: [12, 12, 12, 12],
    lift: 0,
    magnify: 1,
    alpha: 1,
    merge: 0,
    tint: null,
    light: 0,
  },
];

function setup(desynchronized = false) {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const canvas = {
    width: 256,
    height: 256,
    transferToImageBitmap: () => ({ close() {} }),
  } as unknown as OffscreenCanvas;
  const renderer = new Renderer(canvas, recordingGl().gl, desynchronized);
  const placeholder = () => {
    const context = { globalCompositeOperation: "", clearRect() {}, drawImage() {} };
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return { width: 0, height: 0, getContext: () => context } as unknown as OffscreenCanvas;
  };
  renderer.attach(1, placeholder());
  let sequence = 0;
  /** A frame of surface 1 at `x`, with `parts` (material, shapes) only where given. */
  const update = (x: number, parts: Partial<SurfaceUpdate> = {}): FrameUpdate => {
    sequence += 1;
    return {
      type: "frame",
      sequence,
      time: sequence * 16,
      viewport: { width: 800, height: 600, dpr: 1 },
      scroll: new Float32Array(0),
      surfaces: [
        {
          id: 1,
          rank: 1,
          screen: { x, y: 10, width: 100, height: 40 },
          size: { width: 100, height: 40 },
          opacity: 1,
          bleed: [20, 20, 20, 20],
          labelsInGlass: false,
          ...parts,
        },
      ],
      offscreen: [],
    };
  };
  return { renderer, placeholder, update, canvas };
}

test("iOS releases an oversized shared buffer during sustained small draws without resizing for brief dips", () => {
  for (const ios of [true, false]) {
    const { renderer, update, canvas } = setup(ios);
    const draw = (x: number, width: number, height: number) => {
      const rect = { x: 0, y: 0, width, height };
      const frame = update(x, {
        material,
        shapes: shapes.map((shape) => ({ ...shape, rect })),
        size: { width, height },
        screen: { ...rect, x, y: 10 },
      });
      expect(renderer.render(renderer.complete(frame)).surfaces).toBe(1);
    };
    draw(10, 400, 400);
    const large = canvas.width * canvas.height;
    for (let i = 0; i < 6; i++) draw(i, 100, 40);
    expect(canvas.width * canvas.height).toBe(large);
    draw(10, 400, 400);
    for (let i = 0; i < 16; i++) draw(i, 100, 40);
    if (ios) expect(canvas.width * canvas.height).toBeLessThan(large / 4);
    else expect(canvas.width * canvas.height).toBe(large);
  }
});

test("frame tracing lists only redraws and skips collecting IDs by default", () => {
  const { renderer, update } = setup();
  const draw = (frame: FrameUpdate) => renderer.render(renderer.complete(frame));
  expect(draw(update(10, { material, shapes })).redrawn).toBeUndefined();
  expect(draw({ ...update(10), trace: true }).redrawn).toEqual([]);
  expect(draw({ ...update(30), trace: true }).redrawn).toEqual([1]);
  expect(draw(update(50)).redrawn).toBeUndefined();
});

test("a frame without material and shapes draws with the ones last sent", () => {
  const { renderer, update } = setup();
  const first = renderer.complete(update(10, { material, shapes }));
  expect(renderer.render(first).surfaces).toBe(1);
  const next = renderer.complete(update(10));
  expect(next.surfaces[0]?.material).toBe(material);
  expect(next.surfaces[0]?.shapes).toBe(shapes);
  // It is the same frame as before, so there is nothing to draw.
  expect(renderer.render(next).surfaces).toBe(0);
  // Moved, it is drawn again.
  expect(renderer.render(renderer.complete(update(30))).surfaces).toBe(1);
});

test("a change carried by a frame that is replaced before it is drawn still counts", () => {
  const { renderer, update } = setup();
  renderer.complete(update(10, { material, shapes }));
  const dark: Material = { ...material, appearance: "dark" };
  // Never drawn: the worker drops a frame when a newer one arrives first.
  renderer.complete(update(10, { material: dark }));
  const drawn = renderer.complete(update(10));
  expect(drawn.surfaces[0]?.material).toBe(dark);
  expect(drawn.surfaces[0]?.shapes).toBe(shapes);
});

test("what was sent survives a lost context, and a detached surface forgets it", () => {
  const { renderer, placeholder, update } = setup();
  renderer.complete(update(10, { material, shapes }));
  renderer.lose();
  renderer.restore(recordingGl().gl);
  const restored = renderer.complete(update(10));
  expect(restored.surfaces[0]?.material).toBe(material);
  expect(renderer.render(restored).surfaces).toBe(1);
  renderer.detach(1);
  renderer.attach(1, placeholder());
  // Attached again, it has to be sent whole before it can be drawn.
  expect(renderer.complete(update(10)).surfaces).toHaveLength(0);
  expect(renderer.complete(update(10, { material, shapes })).surfaces).toHaveLength(1);
});

/** A box of the page (or of surface `owner`) at `x`, `y`, moved by `scroller` and cut by `clip`. */
const item = (key: number, x: number, y: number, more: Partial<BoxItem> = {}): BoxItem => ({
  kind: "box",
  key,
  owner: 0,
  order: key,
  scroller: 5,
  clip: 0,
  opacity: 1,
  rect: { x, y, width: 60, height: 30 },
  radii: [0, 0, 0, 0],
  fill: [1, 0, 0, 1],
  border: [0, 0, 0, 0],
  borderColor: [0, 0, 0, 0],
  shadows: [],
  ...more,
});

/** Surface 1 over a page of `items` in scroller 5: how many surfaces a scroll to `y` redraws. */
function scrolling(items: BoxItem[], clips: Clip[] = []) {
  const { renderer, update } = setup();
  renderer.display({
    reset: true,
    scrollers: [{ id: 5, parent: 0 }],
    clips,
    upsert: items,
    remove: [],
    bitmaps: [],
    releaseBitmaps: [],
    backdrop: [1, 1, 1, 1],
  });
  renderer.complete(update(10, { material, shapes }));
  return (y: number) =>
    renderer.render(renderer.complete({ ...update(10), scroll: Float32Array.of(5, 0, y) })).surfaces;
}

test("scrolling what is behind glass redraws it, back where it was too", () => {
  const drawn = scrolling([item(1, 20, 20)]);
  expect(drawn(10)).toBe(1);
  expect(drawn(10)).toBe(0);
  expect(drawn(20)).toBe(1);
  expect(drawn(20)).toBe(0);
  expect(drawn(10)).toBe(1);
  // Out from behind it, and in again.
  expect(drawn(400)).toBe(1);
  expect(drawn(410)).toBe(0);
  expect(drawn(10)).toBe(1);
});

test("glass is left alone while something scrolls elsewhere, or out of sight behind a clip", () => {
  const elsewhere = scrolling([item(1, 600, 20)]);
  expect(elsewhere(0)).toBe(1);
  expect(elsewhere(10)).toBe(0);
  const clip: Clip = {
    id: 3,
    parent: 0,
    scroller: 0,
    rect: { x: 0, y: 300, width: 800, height: 200 },
    radii: [0, 0, 0, 0],
  };
  const clipped = scrolling([item(1, 20, 320, { clip: 3 })], [clip]);
  expect(clipped(0)).toBe(1);
  expect(clipped(300)).toBe(0);
});

test("a panel whose own list scrolls keeps its glass", () => {
  const drawn = scrolling([item(1, 20, 20, { owner: 1 }), item(2, 20, 20, { owner: 1, scroller: 0 })]);
  expect(drawn(0)).toBe(1);
  expect(drawn(10)).toBe(0);
});

test("startup never waits for a link where links can be watched, and warms variants after", () => {
  const COMPLETION = 0x91b1;
  const sources = new Map<object, string>();
  const names = new Map<object, string>();
  const done = new Set<string>();
  const recording = recordingGl({
    getExtension: (name: never) =>
      name === "KHR_parallel_shader_compile" ? { COMPLETION_STATUS_KHR: COMPLETION } : null,
    shaderSource: (shader: never, source: never) => {
      sources.set(shader, source);
    },
    attachShader: (program: never, shader: never) => {
      const source = sources.get(shader) ?? "";
      const name =
        /#define (GLASS_\w+)/.exec(source)?.[1] ??
        (source.includes("uBoxes") ? "measure" : (names.get(program) ?? `program${names.size}`));
      names.set(program, name);
    },
    getProgramParameter: (program: never, name: never) =>
      name === COMPLETION ? done.has(names.get(program) ?? "") || done.has("*") : true,
  });
  const statusChecks = () =>
    recording.named("getProgramParameter").filter((call) => call.args[1] !== COMPLETION);
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const canvas = { width: 256, height: 256 } as unknown as OffscreenCanvas;
  const renderer = new Renderer(canvas, recording.gl, false);
  // Only what the first frame draws with: a driver links one after another, so more would delay it.
  expect(recording.named("linkProgram")).toHaveLength(4);
  expect(renderer.start()).toBe(false);
  expect(renderer.lost).toBe(true);
  expect(renderer.startPending).toBe(true);
  expect(statusChecks()).toHaveLength(0);

  // The renderer can draw; the meter links on its own time, after the first frame.
  for (const program of names.values()) if (program !== "measure") done.add(program);
  expect(renderer.start()).toBe(true);
  expect(renderer.lost).toBe(false);
  expect(renderer.startPending).toBe(false);
  expect(statusChecks()).toHaveLength(4);
  expect(renderer.linksInBackground).toBe(true);

  // The first step starts every link side by side and waits for none of them.
  const linked = () => recording.named("linkProgram").length;
  const checked = statusChecks().length;
  expect(renderer.warm(["thumb"])).toBe(true);
  expect(linked()).toBe(8);
  expect(renderer.warm(["thumb"])).toBe(true);
  expect(linked()).toBe(8);
  expect(statusChecks()).toHaveLength(checked);
  done.add("*");
  for (let step = 0; step < 20 && renderer.warm(["thumb"]); step += 1);
  // Five at startup, then Switch, Slider, Multi and Extended: lone bodies draw with the first.
  expect(linked()).toBe(8);
  expect(renderer.warm(["thumb"])).toBe(false);
  renderer.dispose();
});

test("glass that scrolls with all it shows is not redrawn on the way", () => {
  const { renderer, update } = setup();
  renderer.display({
    reset: true,
    scrollers: [{ id: 5, parent: 0 }],
    clips: [],
    upsert: [item(1, 200, 300), item(2, 230, 310)],
    remove: [],
    bitmaps: [],
    releaseBitmaps: [],
    backdrop: [1, 1, 1, 1],
  });
  renderer.complete(update(210, { material, shapes }));
  /** The page scrolled by `y`, the glass with it unless it is `fixed`. */
  const drawn = (y: number, fixed = false) =>
    renderer.render(
      renderer.complete({
        ...update(210, { screen: { x: 210, y: fixed ? 300 : 300 - y, width: 100, height: 40 } }),
        scroll: Float32Array.of(5, 0, y),
      }),
    ).surfaces;
  expect(drawn(0)).toBe(1);
  for (const y of [10, 25, 120]) expect(drawn(y)).toBe(0);
  // On its way out over the window's top edge it already has its whole picture.
  expect(drawn(290)).toBe(0);
  // Held in place, the page moves under it.
  expect(drawn(100, true)).toBe(1);
  expect(drawn(110, true)).toBe(1);
});

test("on iOS a page scrolling under frosted glass shows in it on every frame", () => {
  const { renderer, update } = setup(true);
  renderer.display({
    reset: true,
    scrollers: [{ id: 5, parent: 0 }],
    clips: [],
    upsert: [item(1, 200, 300)],
    remove: [],
    bitmaps: [],
    releaseBitmaps: [],
    backdrop: [1, 1, 1, 1],
  });
  const frosted = { ...material, frost: 4 };
  renderer.complete(update(210, { material: frosted, shapes }));
  const drawn = (y: number) =>
    renderer.render(
      renderer.complete({
        ...update(210, { screen: { x: 210, y: 300, width: 100, height: 40 } }),
        scroll: Float32Array.of(5, 0, y),
      }),
    ).surfaces;
  expect(drawn(0)).toBe(1);
  for (const y of [5, 10, 15]) expect(drawn(y)).toBe(1);
});

test("on iOS a change only a rim's faint far light shows waits its turn", () => {
  const { renderer, update } = setup(true);
  const page = item(6, 0, 0, { scroller: 0, rect: { x: 0, y: 0, width: 800, height: 600 } });
  const show = (upsert: BoxItem[], reset = false) =>
    renderer.display({
      reset,
      scrollers: [],
      clips: [],
      upsert,
      remove: [],
      bitmaps: [],
      releaseBitmaps: [],
      backdrop: [1, 1, 1, 1],
    });
  const change = (id: number, y: number) => show([item(id, 210, y, { scroller: 0 })]);
  const frosted = { ...material, frost: 4 };
  const screen = { x: 210, y: 300, width: 100, height: 40 };
  renderer.complete(update(210, { material: frosted, shapes, screen }));
  const draw = () => renderer.render(renderer.complete(update(210, { screen })));
  show([page], true);
  expect(draw().surfaces).toBe(1);
  // 45 px below the glass: only the reflection in its rim reaches it. It is drawn a little later.
  change(7, 385);
  const later = draw();
  expect(later.surfaces).toBe(0);
  expect(later.held).toBeGreaterThan(0);
  // Right behind it: at once.
  change(8, 310);
  expect(draw().surfaces).toBe(1);
  // Out of reach altogether: never.
  change(9, 440);
  const never = draw();
  expect(never.surfaces).toBe(0);
  expect(never.held).toBe(0);
});
