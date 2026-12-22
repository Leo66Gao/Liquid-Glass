import { expect, test } from "vite-plus/test";
import { presentedRing } from "../src/react/search-ring";

test("the focus ring waits for the glass through expansion and reversal", () => {
  const samples = [36, 100, 172, 120, 36].map((width, frame) => ({
    width, frame, height: 36, x: 172 - width, at: frame * 16,
  }));
  expect(presentedRing(samples, -1, 64).width).toBe(36);
  expect(presentedRing(samples, 1, 70).width).toBe(100);
  expect(presentedRing(samples, 3, 80).x).toBe(52);
  expect(presentedRing(samples, 3, 400).width).toBe(36);
  expect(samples).toHaveLength(1);
});
