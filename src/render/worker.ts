import type {
  BackdropReading,
  FrameMessage,
  PageMessage,
  PreparedMotion,
  WorkerMessage,
} from "../protocol";
import { Recovery, REFUSED_MS } from "./recovery";
import { Renderer, type Timings } from "./renderer";
import { isAndroid, isInsideApp } from "../scene/ios/detect";

/**
 * The render worker. It owns one WebGL2 context on its own OffscreenCanvas and the placeholder
 * canvas of every glass surface. It never schedules work of its own: a `frame` message draws
 * (at most every 6.25 ms, so two frames per 120 Hz refresh never queue up), everything else
 * only updates state. Between messages it is idle.
 */

const scope = globalThis as unknown as DedicatedWorkerGlobalScope;

/** Slightly under a 120 Hz period, so timing jitter never makes the worker skip a refresh. */
const MIN_GAP_MS = 6.25;
/**
 * Held on iOS and never touched. WebKit reports every canvas that is resized and every bitmap
 * that is handed over to the garbage collector at its full size, several MB a frame, and collects
 * once what was reported passes the size of the heap. This worker's heap is so small that it
 * collected on nearly every frame of a moving menu, 2 to 4 ms each, for nothing. A buffer this
 * size counts as heap, so it collects a few times a second at most; as nothing is ever written
 * to it, it takes address space but no memory.
 */
const BALLAST_BYTES = 256 * 1024 * 1024;
const TELEMETRY_EVERY_MS = 250;
/** How often startup asks whether its shaders have linked, where it can without waiting. */
const START_POLL_MS = 2;
/**
 * Glass variants a scene may draw later are linked ahead of use (see `Renderer.warm`) from this
 * long after the first frame is presented, so they never hold back the first frames.
 */
const WARM_AFTER_MS = 32;
/** How often background links are looked in on. */
const WARM_POLL_MS = 16;
/** Their pipelines are only built once nothing has been drawn for this long: it stalls the GPU. */
const QUIET_MS = 100;
/**
 * Where links can't be watched, warming holds the worker for each link: it waits until no frame
 * has been drawn for this long (nothing is moving), and leaves as long between links.
 */
const WARM_IDLE_MS = 300;

const CONTEXT = {
  antialias: false,
  alpha: true,
  premultipliedAlpha: true,
  preserveDrawingBuffer: false,
  powerPreference: "high-performance",
  depth: false,
  stencil: false,
} as const;

let renderer: Renderer | null = null;
let canvas: OffscreenCanvas | null = null;
let desynchronized = false;
let telemetry = false;
let ballast: ArrayBuffer | null = null;
let epoch = 0;
let latest: FrameMessage | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
/** Draws the last frame again when it left something for later (see `Timings.held`). */
let heldTimer: ReturnType<typeof setTimeout> | undefined;
let lastDraw = -Infinity;
/** Shows the frame that is drawn and waits for its moment (see `FrameMessage.due`). */
let show: (() => void) | null = null;
let showTimer: ReturnType<typeof setTimeout> | undefined;
/** How often to ask whether the pictures can be packed again, ms (see `Renderer.tidy`). */
const TIDY_MS = 700;
let tidyTimer: ReturnType<typeof setTimeout> | undefined;
let startTimer: ReturnType<typeof setTimeout> | undefined;
let warmTimer: ReturnType<typeof setTimeout> | undefined;
/** Whether this scene has presented a frame (warming starts after it). */
let presentedOnce = false;
/** What the page says its surfaces can show (see `PreparedMotion`). */
let prepared: readonly PreparedMotion[] = [];
/**
 * The browser presents placeholder canvases in tasks of its own after a frame's task (WebKit
 * copies each canvas there), invisible to the timings above. A message posted at the end of a
 * frame is handled once those are done: its delay is `worker.commit`. Made once counting starts.
 */
let commitProbe: MessageChannel | null = null;

function probeCommit(): void {
  if (!commitProbe) {
    commitProbe = new MessageChannel();
    commitProbe.port1.onmessage = (event: MessageEvent<number>) => {
      if (telemetry) count("worker.commit", performance.now() - event.data);
    };
  }
  commitProbe.port2.postMessage(performance.now());
}

const reported = new Set<string>();

const recovery = new Recovery();
/** Runs once a restored context has lasted long enough to draw with. */
let calmTimer: ReturnType<typeof setTimeout> | undefined;
/** How long the browser has to give a lost context back before a new one is asked for, ms. */
const REOPEN_MS = 4000;
let reopenTimer: ReturnType<typeof setTimeout> | undefined;
let beginTimer: ReturnType<typeof setTimeout> | undefined;
/** What the page sent while there was no context to begin with. */
const waiting: PageMessage[] = [];

const counters = new Map<string, { count: number; ms: number }>();
let telemetryTimer: ReturnType<typeof setTimeout> | undefined;

/** How often to look for finished backdrop readbacks while any are pending. */
const READBACK_POLL_MS = 4;
/** A reading is sent again only once it moves this much (0..1), so a still page stays quiet. */
const READING_STEP = 0.02;
let readbackTimer: ReturnType<typeof setTimeout> | undefined;
const lastReadings = new Map<number, BackdropReading>();

function scheduleReadback(): void {
  if (readbackTimer !== undefined || !renderer || renderer.lost) return;
  const delay = renderer.nextReadingPollMs(READBACK_POLL_MS);
  if (delay >= 0) readbackTimer = setTimeout(pollReadings, delay);
}

/**
 * Send backdrop readings the GPU has finished, then keep polling (briefly) while more are on
 * their way. Readings that barely moved since the last one sent for that surface are dropped.
 */
function pollReadings(): void {
  readbackTimer = undefined;
  if (!renderer || renderer.lost) return;
  let readings: BackdropReading[];
  try {
    readings = renderer.readings();
  } catch (error) {
    fail(messageOf(error));
    return;
  }
  const fresh: BackdropReading[] = [];
  for (const reading of readings) {
    const last = lastReadings.get(reading.id);
    if (
      last &&
      Math.abs(last.luma - reading.luma) < READING_STEP &&
      Math.abs(last.contrast - reading.contrast) < READING_STEP &&
      Math.abs(last.bright - reading.bright) < READING_STEP &&
      Math.abs(last.detail - reading.detail) < READING_STEP
    )
      continue;
    lastReadings.set(reading.id, reading);
    fresh.push(reading);
  }
  if (fresh.length) post({ type: "backdrop", readings: fresh, epoch });
  scheduleReadback();
}

function post(message: WorkerMessage, transfer: Transferable[] = []): void {
  scope.postMessage(message, transfer);
}

function fail(message: string): void {
  if (reported.has(message)) return;
  reported.add(message);
  post({ type: "error", message, epoch });
}

const NO_GPU = "WebGL2 has no GPU here, so glass would be too slow";

/** Browsers that ignore `failIfMajorPerformanceCaveat` still name what draws. */
function drawnBySoftware(gl: WebGL2RenderingContext): boolean {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  return /swiftshader|llvmpipe|softpipe|basic render/i.test(name);
}

function start(options: { desynchronized: boolean; telemetry: boolean; epoch?: number }): void {
  desynchronized = options.desynchronized;
  telemetry = options.telemetry;
  epoch = options.epoch ?? 0;
  if (typeof OffscreenCanvas === "undefined") {
    fail("OffscreenCanvas is not available in workers here, so glass cannot be drawn");
    return;
  }
  if (desynchronized && !ballast) {
    try {
      ballast = new ArrayBuffer(BALLAST_BYTES);
    } catch {
      // Without the room for it, frames are only less even.
    }
  }
  begin(0);
}

/**
 * Ask for the first context. A browser whose graphics just went away refuses for a while, which
 * passes; one without a graphics chip always will.
 */
function begin(refused: number): void {
  beginTimer = undefined;
  // Without a graphics chip the browser draws WebGL on the processor. Glass drawn that way holds the
  // whole page up: it scrolled at 17 frames a second, against 60 with the CSS look.
  const opened = open(true);
  if (!opened) {
    const wait = REFUSED_MS[refused];
    if (wait === undefined || open(false)) {
      waiting.length = 0;
      fail("WebGL2 is not available in workers here or has no GPU, so glass cannot be drawn");
      return;
    }
    post({ type: "lost", story: "refused at the start", epoch });
    beginTimer = setTimeout(() => begin(refused + 1), wait);
    return;
  }
  if (drawnBySoftware(opened.gl)) {
    waiting.length = 0;
    fail(NO_GPU);
    return;
  }
  adopt(opened.canvas);
  try {
    renderer = new Renderer(opened.canvas, opened.gl, desynchronized, desynchronized || isAndroid());
    renderer.onWiped = redraw;
  } catch (error) {
    fail(messageOf(error));
    return;
  }
  // What the page sent meanwhile.
  for (const message of waiting.splice(0)) handle(message);
  pollStart();
}

function open(fast: boolean): { canvas: OffscreenCanvas; gl: WebGL2RenderingContext } | null {
  const canvas = new OffscreenCanvas(256, 256);
  const gl = canvas.getContext("webgl2", {
    ...CONTEXT,
    desynchronized,
    ...(fast && { failIfMajorPerformanceCaveat: true }),
  });
  return gl && !gl.isContextLost() ? { canvas, gl } : null;
}

/** Draw with this canvas from now on, and follow what the browser does to its context. */
function adopt(own: OffscreenCanvas): void {
  canvas = own;
  let calm = 0;
  own.addEventListener("webglcontextlost", (event) => {
    if (canvas !== own) return;
    clearTimeout(calmTimer);
    clearTimeout(reopenTimer);
    const next = recovery.lose(performance.now());
    renderer?.lose();
    if (next === null) {
      fail(`The browser keeps taking the graphics context away: ${recovery.story}`);
      return;
    }
    calm = next;
    // Without preventDefault the context would never be restored.
    event.preventDefault();
    // The restored context links its programs afresh: warm them again after its first frame.
    presentedOnce = false;
    if (warmTimer) clearTimeout(warmTimer);
    warmTimer = undefined;
    // `story` for the message, should the page give up on it.
    post({ type: "lost", story: recovery.story, epoch });
    reopenTimer = setTimeout(reopen, REOPEN_MS);
  });
  own.addEventListener("webglcontextrestored", () => {
    if (canvas !== own) return;
    clearTimeout(calmTimer);
    clearTimeout(reopenTimer);
    // Untouched until it has lasted a while: it may be taken again at once.
    calmTimer = setTimeout(() => {
      const restored = own.getContext("webgl2", { ...CONTEXT, desynchronized });
      if (canvas === own && restored && !restored.isContextLost()) resume(own, restored);
    }, calm);
  });
}

/** Some browsers never give a context back, though they hand out new ones. */
function reopen(): void {
  const opened = open(true);
  if (!opened || drawnBySoftware(opened.gl)) {
    reopenTimer = setTimeout(reopen, REOPEN_MS);
    return;
  }
  adopt(opened.canvas);
  resume(opened.canvas, opened.gl);
}

function resume(own: OffscreenCanvas, gl: WebGL2RenderingContext): void {
  if (!renderer) return;
  try {
    renderer.restore(gl, own);
  } catch (error) {
    // Taken while it was being set up: the loss reports itself.
    if (!gl.isContextLost()) fail(messageOf(error));
    return;
  }
  recovery.begin(performance.now());
  // The page requests a fresh frame, including any input received during recovery.
  post({ type: "ready", epoch });
}

/**
 * Ready once the startup shaders have linked. Where links can be watched, the worker keeps
 * handling messages meanwhile (canvases, display lists and their uploads) instead of blocking.
 */
function pollStart(): void {
  startTimer = undefined;
  const starting = renderer;
  if (!starting) return;
  let started: boolean;
  try {
    started = starting.start();
  } catch (error) {
    renderer = null;
    starting.dispose();
    fail(messageOf(error));
    return;
  }
  if (!started) {
    // A lost context drops what was linking; its restore reports ready instead.
    if (starting.startPending) startTimer = setTimeout(pollStart, START_POLL_MS);
    return;
  }
  recovery.begin(performance.now());
  post({ type: "ready", epoch });
}

/** Pack the pictures again once the page rests, away from any frame. */
function tidy(): void {
  tidyTimer = undefined;
  if (latest || timer !== undefined || show || renderer?.tidy()) tidyTimer = setTimeout(tidy, TIDY_MS);
}

/** Link what the scene may draw next, after its first frame, without holding back any frame. */
function scheduleWarm(delay: number): void {
  if (warmTimer !== undefined || !presentedOnce || !renderer || renderer.lost || recovery.shaky) return;
  warmTimer = setTimeout(warm, delay);
}

function warm(): void {
  warmTimer = undefined;
  if (!renderer || renderer.lost) return;
  if (!renderer.linksInBackground) {
    // Each link holds the worker: only while nothing is moving, and one at a time.
    const idle = performance.now() - lastDraw;
    if (latest || timer !== undefined || idle < WARM_IDLE_MS) {
      scheduleWarm(Math.max(WARM_POLL_MS, WARM_IDLE_MS - idle));
      return;
    }
  }
  let more: boolean;
  try {
    more = renderer.warm(prepared, !latest && performance.now() - lastDraw > QUIET_MS);
  } catch (error) {
    fail(messageOf(error));
    return;
  }
  if (more) scheduleWarm(renderer.linksInBackground ? WARM_POLL_MS : WARM_IDLE_MS);
}

/** Reset scene state while keeping the WebGL2 context and compiled shaders warm for reuse. */
function reset(nextEpoch: number): void {
  epoch = nextEpoch;
  if (timer) clearTimeout(timer);
  timer = undefined;
  clearTimeout(heldTimer);
  clearTimeout(tidyTimer);
  tidyTimer = undefined;
  if (readbackTimer) clearTimeout(readbackTimer);
  readbackTimer = undefined;
  latest = null;
  shown = null;
  show = null;
  clearTimeout(showTimer);
  lastDraw = -Infinity;
  if (warmTimer) clearTimeout(warmTimer);
  warmTimer = undefined;
  // What was linked stays linked; the next scene says what it needs.
  presentedOnce = false;
  prepared = [];
  lastReadings.clear();
  reported.clear();
  setTelemetry(false);
  renderer?.reset();
}

function schedule(): void {
  // One frame at a time: the next is drawn once this one is shown.
  if (timer || show) return;
  const wait = lastDraw + MIN_GAP_MS - performance.now();
  if (wait <= 0) {
    draw();
    return;
  }
  timer = setTimeout(() => {
    timer = undefined;
    draw();
  }, wait);
}

function draw(): void {
  const frame = latest;
  latest = null;
  if (!frame) return;
  clearTimeout(heldTimer);
  const started = performance.now();
  lastDraw = started;
  let timings: Timings | null = null;
  if (renderer && !renderer.lost) {
    try {
      timings = renderer.render(frame, frame.due !== undefined);
    } catch (error) {
      fail(messageOf(error));
    }
  }
  scheduleReadback();
  // Acknowledging a blank frame would hide the CSS body and native labels.
  if (!timings || renderer?.lost) return;
  const drawn = timings;
  const spent = performance.now() - started;
  const wait = frame.due === undefined ? 0 : frame.due - performance.timeOrigin - performance.now();
  if (wait < 1) {
    finish(frame, drawn, spent);
    return;
  }
  show = () => {
    show = null;
    finish(frame, drawn, spent);
    if (latest) schedule();
  };
  showTimer = setTimeout(() => show?.(), wait);
}

/** The last frame shown, to draw again when what it drew is gone. */
let shown: FrameMessage | null = null;

function redraw(): void {
  if (!shown || !renderer || renderer.lost) return;
  latest ??= { ...shown, due: undefined };
  schedule();
}

/** Glass that has rested this long is copied, ms. */
const COPY_REST_MS = 200;
let copyTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * Browsers inside apps take the graphics away again and again, and every canvas goes empty with
 * them. Image files stay: the page puts these up until glass can be drawn again.
 */
async function copy(): Promise<void> {
  if (!renderer || renderer.lost || renderer.wiped) return;
  const from = epoch;
  const copies = await Promise.all(
    renderer.changed().map(async ({ surface, canvas }) => {
      const file = await canvas.convertToBlob().catch(() => null);
      return file && { surface, file };
    }),
  );
  // One made as the graphics went may be empty.
  if (from !== epoch || !renderer || renderer.lost || renderer.wiped) return;
  const good = copies.filter((entry) => entry !== null);
  if (good.length) post({ type: "copies", copies: good, epoch });
}

/** Show a drawn frame and tell the page. `spent` is how long drawing it took. */
function finish(frame: FrameMessage, timings: Timings, spent: number): void {
  shown = frame;
  const started = performance.now();
  try {
    timings.copy += renderer?.present() ?? 0;
  } catch (error) {
    fail(messageOf(error));
    return;
  }
  if (timings.held) {
    heldTimer = setTimeout(() => {
      latest ??= { ...frame, due: undefined };
      schedule();
    }, timings.held);
  }
  // Not to be seen yet: it is drawn again once the browser gives the canvases back.
  if (renderer?.wiped) return;
  if (isInsideApp() || recovery.shaky) {
    clearTimeout(copyTimer);
    copyTimer = setTimeout(copy, COPY_REST_MS);
  }
  const pictures = renderer?.outgoing() ?? [];
  post(
    {
      type: "presented",
      sequence: frame.sequence,
      at: performance.timeOrigin + performance.now(),
      ...(timings.redrawn && { redrawn: timings.redrawn }),
      ...(pictures.length && { pictures }),
      epoch,
    },
    pictures.map(({ image }) => image),
  );
  if (!presentedOnce) {
    presentedOnce = true;
    scheduleWarm(WARM_AFTER_MS);
  }
  if (telemetry) {
    probeCommit();
    count("worker.present", spent + performance.now() - started);
    count("worker.underlay", timings.underlay);
    count("worker.frost", timings.frost);
    count("worker.glass", timings.glass, timings.surfaces);
    count("worker.copy", timings.copy, timings.surfaces);
    // Counts only: placeholders redrawn in part, and kilopixels redrawn.
    if (timings.partial) count("worker.partial", 0, timings.partial);
    count("worker.kpx", 0, Math.round(timings.pixels / 1000));
    if (!telemetryTimer) telemetryTimer = setTimeout(report, TELEMETRY_EVERY_MS);
  }
}

function count(name: string, ms: number, times = 1): void {
  const entry = counters.get(name);
  if (entry) {
    entry.count += times;
    entry.ms += ms;
  } else counters.set(name, { count: times, ms });
}

function report(): void {
  telemetryTimer = undefined;
  if (!counters.size) return;
  const out: Record<string, { count: number; ms: number }> = {};
  for (const [name, entry] of counters) out[name] = { count: entry.count, ms: entry.ms };
  counters.clear();
  post({ type: "telemetry", counters: out, epoch });
}

/** Count, or stop counting and drop what was counted, as someone starts or stops reading it. */
function setTelemetry(enabled: boolean): void {
  if (enabled === telemetry) return;
  telemetry = enabled;
  if (enabled) return;
  counters.clear();
  if (telemetryTimer) clearTimeout(telemetryTimer);
  telemetryTimer = undefined;
}

function dispose(): void {
  if (timer) clearTimeout(timer);
  show = null;
  clearTimeout(showTimer);
  clearTimeout(heldTimer);
  clearTimeout(beginTimer);
  clearTimeout(calmTimer);
  clearTimeout(reopenTimer);
  if (startTimer) clearTimeout(startTimer);
  if (warmTimer) clearTimeout(warmTimer);
  if (telemetryTimer) clearTimeout(telemetryTimer);
  if (readbackTimer) clearTimeout(readbackTimer);
  renderer?.dispose();
  renderer = null;
  canvas = null;
  ballast = null;
  scope.close();
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function handle(message: PageMessage): void {
  switch (message.type) {
    case "start":
      start(message);
      return;
    case "attach":
      renderer?.attach(message.surface, message.canvas);
      return;
    case "detach":
      renderer?.detach(message.surface);
      lastReadings.delete(message.surface);
      return;
    case "display":
      if (renderer) {
        renderer.display(message.patch);
        tidyTimer ??= setTimeout(tidy, TIDY_MS);
      } else for (const upload of message.patch.bitmaps) upload.image.close();
      return;
    case "frame":
      // Filled in as frames arrive, not as they are drawn: a frame replaced before it is drawn
      // may be the one that carried a change. Without a renderer the worker has failed.
      if (!renderer) return;
      latest = renderer.complete(message);
      schedule();
      return;
    case "telemetry":
      setTelemetry(message.enabled);
      return;
    case "prepare":
      prepared = message.motion;
      scheduleWarm(WARM_POLL_MS);
      return;
    case "reset":
      reset(message.epoch);
      return;
    case "dispose":
      dispose();
      return;
  }
}

scope.addEventListener("message", (event: MessageEvent<PageMessage>) => {
  const message = event.data;
  if (beginTimer !== undefined && message.type !== "dispose") {
    waiting.push(message);
    return;
  }
  try {
    handle(message);
  } catch (error) {
    fail(messageOf(error));
  }
});
