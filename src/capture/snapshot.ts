import { isInsideApp } from "../scene/ios/detect";

/**
 * Bitmaps taken from a 2D canvas with `transferToImageBitmap`. WebKit uploads these to WebGL
 * with straight alpha while other engines premultiply them, so the worker is told which bitmaps
 * came this way and premultiplies them itself where the engine doesn't.
 */
/**
 * Whether snapshots are drawn in memory, not on the GPU. The browser may take what is on the GPU
 * away, as browsers inside other apps do all the time, and snapshots there come back empty.
 */
let inMemory = isInsideApp();
/** Goes up when canvases made before no longer do. */
let version = 0;
export const penVersion = (): number => version;

/** Draw snapshots in memory from now on. False if they already were. */
export function keepInMemory(): boolean {
  if (inMemory) return false;
  inMemory = true;
  version += 1;
  return true;
}

/** The context to draw a snapshot with. */
export const penOf = (canvas: OffscreenCanvas): OffscreenCanvasRenderingContext2D | null =>
  canvas.getContext("2d", inMemory ? { willReadFrequently: true } : undefined);

const snapshots = new WeakSet<ImageBitmap>();

export function snapshot(canvas: OffscreenCanvas): ImageBitmap {
  const image = canvas.transferToImageBitmap();
  snapshots.add(image);
  return image;
}

export function isSnapshot(image: ImageBitmap): boolean {
  return snapshots.has(image);
}
