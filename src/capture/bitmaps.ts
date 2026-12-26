/**
 * Every bitmap the capture sends: text runs, icons, images, gradients and live frames. Bitmaps
 * are shared by a content key and reference-counted by the items drawing them. When the last
 * item lets go, a bitmap is kept a little longer within a pixel budget, so one that comes back
 * after a re-render or a scroll is neither drawn nor uploaded again. Bitmaps that took a decode
 * to make (an image, an icon) are the last to go: the ones drawn synchronously (text runs,
 * gradients) leave first, so images keep the whole budget they had before those were kept.
 *
 * Uploads and releases queue up here and leave with the next patch. A bitmap released before it
 * was ever sent is closed locally and never mentioned to the worker.
 */

import type { BitmapUpload } from "../protocol";
import { isSnapshot } from "./snapshot";
import type { Resource } from "./types";

/** Pixels of unused bitmaps kept for reuse before the oldest is released. */
const IDLE_PIXELS = 8 * 1024 * 1024;
const IDLE_COUNT = 512;
/** Pictures decoded at once. */
const DECODES = 3;

export class BitmapStore {
  private readonly byKey = new Map<string, Resource>();
  /** Unused, ready resources that took a decode to make, in least-recently-used order. */
  private readonly idle = new Set<Resource>();
  /** Unused, ready resources drawn synchronously, in least-recently-used order. */
  private readonly idleDrawn = new Set<Resource>();
  /** Resources drawn synchronously (see `putSync`). */
  private readonly drawn = new WeakSet<Resource>();
  /** Resources whose bitmap is a snapshot of a canvas. */
  private readonly snapshots = new WeakSet<Resource>();
  private idlePixels = 0;
  private nextId = 1;
  private uploads = new Map<number, ImageBitmap>();
  private releases: number[] = [];
  /** Bitmap ids the worker has received. */
  private readonly sent = new Set<number>();
  private disposed = false;
  /** Bitmaps being produced (an image decoding, an icon rasterising). */
  private producing = 0;
  /** Pictures waiting for their turn to be decoded, and how many are being decoded. */
  private readonly queue = new Map<
    Resource,
    { readonly distance: () => number; readonly produce: () => Promise<ImageBitmap | null> }
  >();
  private decoding = 0;

  constructor(private readonly onReady: (resource: Resource) => void) {}

  get(key: string): Resource | undefined {
    const resource = this.byKey.get(key);
    if (resource) this.wake(resource);
    return resource;
  }

  /** Take a resource out of the idle lists, if it is in one. */
  private wake(resource: Resource): void {
    if (this.idle.delete(resource) || this.idleDrawn.delete(resource))
      this.idlePixels -= resource.width * resource.height;
  }

  private create(key: string, owned: boolean, keep: boolean): Resource {
    const resource: Resource = {
      key,
      keep,
      bitmap: this.nextId++,
      state: "pending",
      width: 0,
      height: 0,
      refs: 0,
      waiting: new Set(),
      owned,
      meta: null,
      generation: 0,
    };
    if (!owned) this.byKey.set(key, resource);
    return resource;
  }

  /** Snapshots are made again when they are next asked for: the browser took the ones there are. */
  forgetSnapshots(): void {
    for (const [key, resource] of this.byKey)
      if (this.snapshots.has(resource) && resource.state === "ready") this.byKey.delete(key);
  }

  /** A resource whose bitmap is ready now. */
  putSync(key: string, image: ImageBitmap): Resource {
    const resource = this.create(key, false, true);
    this.drawn.add(resource);
    this.ready(resource, image);
    return resource;
  }

  /** A resource produced later; items drawing it wait until it is ready. */
  putAsync(key: string, produce: () => Promise<ImageBitmap | null>): Resource {
    const resource = this.create(key, false, true);
    this.producing += 1;
    produce().then(
      (image) => {
        this.producing -= 1;
        if (!image) return this.fail(resource);
        if (this.disposed || this.byKey.get(key) !== resource) {
          image.close();
          return;
        }
        this.ready(resource, image);
        this.onReady(resource);
      },
      () => {
        this.producing -= 1;
        this.fail(resource);
      },
    );
    return resource;
  }

  /**
   * A picture to decode when its turn comes: the nearest to what is on screen first, and not at all
   * if it has gone by. In their own order, the ones on screen after a fast scroll would wait for all
   * that went past.
   */
  putDecoded(
    key: string,
    distance: () => number,
    produce: () => Promise<ImageBitmap | null>,
  ): Resource {
    const resource = this.create(key, false, true);
    this.queue.set(resource, { distance, produce });
    this.producing += 1;
    if (this.queue.size === 1) queueMicrotask(this.next);
    return resource;
  }

  private readonly next = (): void => {
    while (!this.disposed && this.decoding < DECODES && this.queue.size) {
      let best: Resource | null = null;
      let least = Infinity;
      for (const [resource, { distance }] of this.queue) {
        const far = distance();
        if (best && far >= least) continue;
        best = resource;
        least = far;
      }
      const resource = best!;
      const { produce } = this.queue.get(resource)!;
      this.queue.delete(resource);
      this.decoding += 1;
      const done = (image: ImageBitmap | null) => {
        this.decoding -= 1;
        this.producing -= 1;
        if (!image) this.fail(resource);
        else if (this.disposed || this.byKey.get(resource.key) !== resource) image.close();
        else {
          this.ready(resource, image);
          this.onReady(resource);
        }
        this.next();
      };
      produce().then(done, () => done(null));
    }
  };

  /** Whether any bitmap is still being produced, so what's captured isn't all drawn yet. */
  get busy(): boolean {
    return this.producing > 0;
  }

  /** A resource owned by its creator (a live source): never shared, never freed by refs. */
  owned(key: string): Resource {
    return this.create(key, true, false);
  }

  /** Replace an owned resource's bitmap (a new video frame). */
  replace(resource: Resource, image: ImageBitmap): void {
    if (this.disposed) {
      image.close();
      return;
    }
    const wasReady = resource.state === "ready";
    const resized = resource.width !== image.width || resource.height !== image.height;
    this.ready(resource, image);
    if (resized && wasReady) resource.generation += 1;
    if (!wasReady || resized) this.onReady(resource);
  }

  private ready(resource: Resource, image: ImageBitmap): void {
    resource.state = "ready";
    if (isSnapshot(image)) this.snapshots.add(resource);
    resource.width = image.width;
    resource.height = image.height;
    const previous = this.uploads.get(resource.bitmap);
    if (previous && previous !== image) previous.close();
    this.uploads.set(resource.bitmap, image);
  }

  private fail(resource: Resource): void {
    resource.state = "failed";
    resource.waiting.clear();
    // Let a surface waiting for its last icon finish handing off its labels.
    if (!this.disposed && resource.refs) this.onReady(resource);
  }

  acquire(resource: Resource): void {
    resource.refs += 1;
    if (resource.refs === 1) this.wake(resource);
  }

  release(resource: Resource): void {
    resource.refs -= 1;
    if (resource.refs > 0 || resource.owned) return;
    resource.refs = 0;
    if (this.queue.delete(resource)) {
      // Gone by before its turn came.
      this.producing -= 1;
      this.free(resource);
      return;
    }
    if (resource.state === "failed") {
      this.byKey.delete(resource.key);
      return;
    }
    if (!resource.keep) {
      this.free(resource);
      return;
    }
    (this.drawn.has(resource) ? this.idleDrawn : this.idle).add(resource);
    this.idlePixels += resource.width * resource.height;
    this.trim(IDLE_PIXELS, IDLE_COUNT);
  }

  /** Release unused bitmaps down to a budget, the synchronously drawn ones first. */
  trim(pixels: number, count: number): void {
    for (const list of [this.idleDrawn, this.idle]) {
      for (const resource of list) {
        if (this.idlePixels <= pixels && this.idle.size + this.idleDrawn.size <= count) return;
        list.delete(resource);
        this.idlePixels -= resource.width * resource.height;
        this.free(resource);
      }
    }
  }

  /** Free an owned resource's bitmap. */
  drop(resource: Resource): void {
    this.free(resource);
  }

  private free(resource: Resource): void {
    if (this.byKey.get(resource.key) === resource) this.byKey.delete(resource.key);
    resource.waiting.clear();
    const pending = this.uploads.get(resource.bitmap);
    if (pending) {
      pending.close();
      this.uploads.delete(resource.bitmap);
    }
    if (this.sent.delete(resource.bitmap)) this.releases.push(resource.bitmap);
    resource.state = "failed";
  }

  hasPending(): boolean {
    return this.uploads.size > 0 || this.releases.length > 0;
  }

  /** Everything queued for the next patch. */
  take(): { bitmaps: BitmapUpload[]; transfer: ImageBitmap[]; releases: number[] } {
    const bitmaps: BitmapUpload[] = [];
    const transfer: ImageBitmap[] = [];
    for (const [id, image] of this.uploads) {
      bitmaps.push({ id, image, snapshot: isSnapshot(image) });
      transfer.push(image);
      this.sent.add(id);
    }
    this.uploads = new Map();
    const releases = this.releases;
    this.releases = [];
    return { bitmaps, transfer, releases };
  }

  dispose(): void {
    this.disposed = true;
    this.queue.clear();
    for (const image of this.uploads.values()) image.close();
    this.uploads.clear();
    this.byKey.clear();
    this.idle.clear();
    this.idleDrawn.clear();
  }
}
