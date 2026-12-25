// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import type { Material } from "../src/protocol";
import { liveBackdrop } from "../src/scene/live-backdrop";

const glass = { frost: 5, sharp: 1, lighten: 0.675, fill: 0, gain: 0.5, saturation: 1 } as unknown as Material;

afterEach(() => vi.unstubAllGlobals());

it("lights the page behind as the glass does, with one filter for equal glass", () => {
  vi.stubGlobal("navigator", { userAgentData: { brands: [{ brand: "Chromium" }] } });
  const filter = liveBackdrop(document, glass);
  expect(filter).toBe("url(#lg-live-1) saturate(2)");
  expect(liveBackdrop(document, { ...glass })).toBe(filter);
  expect(document.querySelectorAll("filter")).toHaveLength(1);
  expect(document.querySelector("feBlend")?.getAttribute("mode")).toBe("lighten");
  liveBackdrop(document, { ...glass, lighten: -0.5 });
  expect(document.querySelectorAll("feBlend")[1]?.getAttribute("mode")).toBe("darken");
});

it("uses only plain filters where a live backdrop can't take an SVG one", () => {
  vi.stubGlobal("navigator", {});
  expect(liveBackdrop(document, glass)).toMatch(/^blur\(0\.7px\) saturate\(2\) brightness\(1\.04\)$/);
});
