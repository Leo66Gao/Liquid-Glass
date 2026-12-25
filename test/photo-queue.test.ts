import { expect, it, vi } from "vitest";
import { BitmapStore } from "../src/capture/bitmaps";

const image = () => ({ width: 100, height: 100, close: vi.fn() }) as unknown as ImageBitmap;
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

it("decodes the picture nearest to the window first, and none that has gone by", async () => {
  const store = new BitmapStore(() => {});
  const order: string[] = [];
  const finish: (() => void)[] = [];
  const ask = (key: string, distance: number) => {
    const resource = store.putDecoded(key, () => distance, () => {
      order.push(key);
      return new Promise((resolve) => finish.push(() => resolve(image())));
    });
    store.acquire(resource);
    return resource;
  };
  for (const key of ["a", "b", "c"]) ask(key, 0);
  const passed = ask("passed", 50);
  ask("far", 900);
  const near = ask("near", 10);
  await settle();
  expect(order).toEqual(["a", "b", "c"]);

  store.release(passed);
  expect(store.get("passed")).toBeUndefined();
  for (let guard = 0; guard < 5; guard += 1) {
    finish.splice(0, 1)[0]?.();
    await settle();
  }
  expect(order).toEqual(["a", "b", "c", "near", "far"]);
  expect(near.state).toBe("ready");
  expect(store.busy).toBe(false);
});
