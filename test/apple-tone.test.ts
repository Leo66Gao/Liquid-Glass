import { expect, test } from "vite-plus/test";
import { resolveMaterial } from "../src/core/material";

/** Grays seen through NSGlassEffectView on macOS 27.3, 8 bit. */
const GRAYS = [36, 72, 109, 145, 182, 218];
const APPLE = [
  { kind: "clear", appearance: "light", tintAmount: 0, seen: [66, 101, 136, 170, 206, 240] },
  { kind: "clear", appearance: "dark", tintAmount: 0, seen: [66, 101, 136, 170, 206, 240] },
  { kind: "regular", appearance: "light", tintAmount: 0, seen: [125, 147, 169, 190, 212, 232] },
  { kind: "regular", appearance: "light", tintAmount: 0.5, seen: [151, 168, 186, 203, 220, 237] },
  { kind: "regular", appearance: "dark", tintAmount: 0, seen: [66, 96, 122, 144, 162, 175] },
  { kind: "regular", appearance: "dark", tintAmount: 0.5, seen: [66, 96, 122, 144, 162, 175] },
] as const;

test("the face turns grays into the ones Apple's glass shows", () => {
  for (const { seen, ...look } of APPLE) {
    const m = resolveMaterial({ ...look, width: 480, height: 62, tint: null });
    GRAYS.forEach((gray, index) => {
      const luma = gray / 255;
      const shown = 255 * (m.lift + m.gain * luma * (1 - m.curve * luma));
      const off = Math.abs(shown - (seen[index] ?? 0));
      expect(off, `${look.kind} ${look.appearance} ${look.tintAmount} at ${gray}`).toBeLessThan(4);
    });
  }
});
