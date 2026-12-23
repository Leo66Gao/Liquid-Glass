import { expect, test } from "vite-plus/test";
import { readFileSync } from "node:fs";

test("the corners of the look before the engine come before every component's own", () => {
  const css = readFileSync("src/scene/styles.ts", "utf8");
  const rule = css.indexOf(":where([data-lg-fallback]){border-radius");
  const first = css.indexOf("border-radius", css.indexOf("@layer liquid-glass{\n"));
  expect(rule).toBeGreaterThan(0);
  expect(first).toBe(css.indexOf("border-radius", rule));
});
