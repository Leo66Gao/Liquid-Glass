import { expect, test, vi } from "vite-plus/test";
import { fillWheel } from "../src/react/color-picker";

test("the wheel yields to input without restarting the dither pattern", async () => {
  const make = () => ({ width: 32, height: 32, data: new Uint8ClampedArray(32 * 32 * 4) }) as ImageData;
  const reference = make(), sliced = make();
  const clock = vi.spyOn(performance, "now").mockReturnValue(0);
  try {
    const pause = vi.fn(async () => {});
    await fillWheel(reference, pause);
    expect(pause).not.toHaveBeenCalled();
    let time = 0;
    clock.mockImplementation(() => ++time);
    await fillWheel(sliced, pause);
    expect(pause).toHaveBeenCalledTimes(15);
    expect(sliced.data).toEqual(reference.data);
    expect(sliced.data[0]).toBe(0);
    expect(sliced.data[(16 * 32 + 16) * 4 + 3]).toBe(255);
  } finally {
    clock.mockRestore();
  }
});
