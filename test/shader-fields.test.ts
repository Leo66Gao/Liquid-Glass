import { readFileSync } from "node:fs";
import { expect, test } from "vite-plus/test";

// The tests' WebGL stub compiles nothing, so a constructor that misses a new field would only
// fail in a browser, where all the glass falls back to plain CSS.
test("the glass shader builds its Field with every member", () => {
  const glsl = readFileSync("src/render/shaders/glass.frag.glsl", "utf8");
  const members = glsl.match(/struct Field \{([^}]*)\}/)![1]!.replace(/\/\/.*/g, "").split(";").filter((s) => s.trim());
  const built = [...glsl.matchAll(/= Field\((.*)\);/g)];
  expect(built.length).toBeGreaterThan(0);
  for (const [, args] of built) {
    let depth = 0, count = 1;
    for (const c of args!) {
      if (c === "(") depth += 1;
      else if (c === ")") depth -= 1;
      else if (c === "," && depth === 0) count += 1;
    }
    expect(count).toBe(members.length);
  }
});
