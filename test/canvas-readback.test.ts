// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vite-plus/test";
import { bitmapOf, canvasReadable } from "../src/capture/media";

afterEach(() => vi.unstubAllGlobals());

test("a canvas is read back once, and refused as soon as its bitmap can't be handed over", async () => {
  const getImageData = vi.fn();
  vi.stubGlobal(
    "OffscreenCanvas",
    class {
      getContext = () => ({ clearRect() {}, drawImage() {}, getImageData });
    },
  );
  vi.stubGlobal("createImageBitmap", async () => ({ close() {} }));
  let tainted = false;
  vi.stubGlobal("structuredClone", (value: unknown) => {
    if (tainted) throw new Error("DataCloneError");
    return value;
  });
  const canvas = document.createElement("canvas");
  for (let frame = 0; frame < 5; frame += 1) expect(await bitmapOf(canvas, 8, 8)).not.toBeNull();
  expect(getImageData).toHaveBeenCalledTimes(1);
  tainted = true;
  expect(await bitmapOf(canvas, 8, 8)).toBeNull();
  expect(canvasReadable(canvas)).toBe(false);
});

test("a large photo is decoded from its bytes, not in line from the element", async () => {
  const blob = new Blob(["photo"]);
  const fetched = vi.fn(async () => ({ ok: true, blob: async () => blob }));
  const decoded = vi.fn(async (_source: unknown) => ({ close() {} }));
  vi.stubGlobal("fetch", fetched);
  vi.stubGlobal("createImageBitmap", decoded);
  const photo = (src: string, side: number) => {
    const image = document.createElement("img");
    image.src = src;
    Object.defineProperty(image, "naturalWidth", { value: side });
    Object.defineProperty(image, "naturalHeight", { value: side });
    return image;
  };
  await bitmapOf(photo("/photo.jpg", 2000), 100, 100);
  expect(decoded.mock.lastCall?.[0]).toBe(blob);

  // Small pictures and other sites' stay with the element.
  for (const image of [photo("/icon.png", 64), photo("https://elsewhere.test/a.jpg", 2000)]) {
    await bitmapOf(image, 10, 10);
    expect(decoded.mock.lastCall?.[0]).toBe(image);
  }
  expect(fetched).toHaveBeenCalledTimes(1);

  // Bytes that can't be fetched again: the element still works.
  fetched.mockRejectedValueOnce(new Error("offline"));
  const image = photo("/other.jpg", 2000);
  expect(await bitmapOf(image, 10, 10)).not.toBeNull();
  expect(decoded.mock.lastCall?.[0]).toBe(image);
});
