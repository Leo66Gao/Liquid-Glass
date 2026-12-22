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
