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

/** Grays seen through a macOS 27.3 notification, 344 x 58 pt, at 0, 64, 128, 191 and 255. */
test("a notification keeps a panel's tone however short it is", () => {
  for (const [appearance, seen] of [
    ["light", [104, 146, 188, 225, 254]],
    ["dark", [32, 82, 122, 143, 146]],
  ] as const) {
    const m = resolveMaterial({
      kind: "regular",
      appearance,
      tintAmount: 0,
      floating: "banner",
      width: 344,
      height: 58,
      tint: null,
    });
    [0, 64, 128, 191, 255].forEach((gray, index) => {
      const luma = gray / 255;
      const shown = Math.min(255, 255 * (m.lift + m.gain * luma * (1 - m.curve * luma)));
      expect(Math.abs(shown - seen[index]!), `${appearance} at ${gray}`).toBeLessThan(5);
    });
    // The bend of a 160 pt panel: 60 pt of pull over the outer 20.
    expect(m.pull * 29).toBeCloseTo(60);
    expect(m.bezel).toBe(20);
  }
});
