// @vitest-environment jsdom
import { expect, test } from "vite-plus/test";
import { rankSurfaces, restacks } from "../src/scene/stacking";

test("an inline style restacks only when it changes a stacking context or a z-index", () => {
  document.body.innerHTML = `<div id="wrap"><div id="a"></div></div><div id="b"></div>`;
  const [wrap, a, b] = ["wrap", "a", "b"].map((id) => document.getElementById(id)!);
  const surfaces = [a!, b!];
  rankSurfaces(surfaces);
  wrap!.style.setProperty("--value", "3");
  wrap!.style.color = "red";
  expect(restacks(wrap!, surfaces)).toBe(false);
  wrap!.style.position = "relative";
  wrap!.style.zIndex = "4";
  expect(restacks(wrap!, surfaces)).toBe(true);
  rankSurfaces(surfaces);
  expect(restacks(wrap!, surfaces)).toBe(false);
  wrap!.style.zIndex = "5";
  expect(restacks(wrap!, surfaces)).toBe(true);
});
