/**
 * A small version of every picture on the page, made before it scrolls into view. Decoding a picture
 * takes longer than a fast scroll takes to reach it, and glass over it would show nothing behind,
 * or what was there before. Behind glass, which blurs, the small one looks nearly the same until the
 * whole one is ready.
 */

import type { BitmapStore } from "./bitmaps";
import { bitmapOf, imageReadable } from "./media";
import type { Resource } from "./types";

/** The longer side of a small version, px. */
const SIDE = 240;
/** How many are kept, the last used longest. */
const LIMIT = 260;
/** Pictures with more pixels than this take too long to decode twice. */
const LARGEST = 3_000_000;
/** How long the page is left alone before more are made, ms. */
const REST_MS = 120;

/** How far an element is from the window, CSS px (0: on screen). */
export function distanceTo(element: Element): number {
  const { left, top, right, bottom } = element.getBoundingClientRect();
  return Math.max(0, -bottom, top - innerHeight) + Math.max(0, -right, left - innerWidth);
}

const sizeOf = (width: number, height: number) => {
  const k = Math.min(1, SIDE / Math.max(width, height, 1));
  return [Math.max(1, Math.round(width * k)), Math.max(1, Math.round(height * k))] as const;
};

export class Previews {
  private readonly made = new Map<string, Resource>();
  private readonly tried = new Set<string>();
  private timer: ReturnType<typeof setTimeout> | undefined;
  private working = false;
  /** Times it looked for pictures still loading since the page last changed. */
  private looks = 0;
  private stopped = false;

  constructor(
    private readonly store: BitmapStore,
    private readonly root: Element,
  ) {}

  get(src: string): Resource | undefined {
    const resource = this.made.get(src);
    if (!resource) return undefined;
    this.made.delete(src);
    this.made.set(src, resource);
    return resource;
  }

  /** Make one from a picture that was just decoded. */
  async from(src: string, bitmap: ImageBitmap): Promise<void> {
    if (this.made.has(src) || this.stopped) return;
    const [resizeWidth, resizeHeight] = sizeOf(bitmap.width, bitmap.height);
    try {
      const options = { resizeWidth, resizeHeight, resizeQuality: "medium" } as const;
      this.keep(src, await createImageBitmap(bitmap, options));
    } catch {
      // It shows once the whole one is ready.
    }
  }

  private keep(src: string, image: ImageBitmap): void {
    if (this.stopped || this.made.has(src)) {
      image.close();
      return;
    }
    const resource = this.store.putSync(`small|${src}`, image);
    this.store.acquire(resource);
    this.made.set(src, resource);
    if (this.made.size <= LIMIT) return;
    const [oldest, last] = this.made.entries().next().value!;
    this.made.delete(oldest);
    this.store.release(last);
  }

  /** Make the missing ones, the nearest first, one at a time, once nothing else is decoding. */
  soon(): void {
    this.looks = 0;
    this.later(REST_MS);
  }

  private later(delay: number): void {
    if (this.timer !== undefined || this.working || this.stopped) return;
    this.timer = setTimeout(() => {
      this.timer = undefined;
      void this.work();
    }, delay);
  }

  private async work(): Promise<void> {
    this.working = true;
    const waiting = [...this.root.querySelectorAll("img")]
      .filter((img) => this.wants(img))
      .map((img) => ({ img, far: distanceTo(img) }))
      .sort((a, b) => a.far - b.far)
      .slice(0, LIMIT - 100);
    for (const { img } of waiting) {
      // Pictures about to be seen come first.
      while (this.store.busy && !this.stopped) await new Promise((r) => setTimeout(r, 16));
      if (this.stopped) break;
      if (!this.wants(img)) continue;
      const src = img.currentSrc || img.src;
      this.tried.add(src);
      const [width, height] = sizeOf(img.naturalWidth, img.naturalHeight);
      const bitmap = await bitmapOf(img, width, height);
      if (bitmap) this.keep(src, bitmap);
    }
    this.working = false;
    // Pictures far down the page load without anything near the window changing: look again.
    const loading = [...this.root.querySelectorAll("img")].some(
      (img) => !img.complete && img.loading !== "lazy",
    );
    if (waiting.length) this.later(REST_MS);
    else if (loading || this.looks < 3) {
      this.looks += 1;
      if (this.looks < 30) this.later(500);
    }
  }

  private wants(img: HTMLImageElement): boolean {
    const src = img.currentSrc || img.src;
    if (!src || !img.complete || !img.naturalWidth) return false;
    if (img.naturalWidth * img.naturalHeight > LARGEST) return false;
    return !this.made.has(src) && !this.tried.has(src) && imageReadable(img, src);
  }

  stop(): void {
    this.stopped = true;
    clearTimeout(this.timer);
  }
}
