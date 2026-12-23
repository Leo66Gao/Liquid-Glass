import { readFileSync } from "node:fs";
import { expect, test } from "vite-plus/test";
import * as react from "../src/react/index";

test("every component the guides name exists", () => {
  for (const file of ["README.md", "AGENTS.md", "docs/components.md", "docs/glass.md", "docs/advanced.md"]) {
    const named = new Set(readFileSync(file, "utf8").match(/<Glass[A-Z]\w+|`Glass[A-Z]\w+/g));
    const missing = [...named].map((name) => name.slice(1)).filter((name) => !(name in react));
    expect(missing, file).toEqual([]);
  }
});
