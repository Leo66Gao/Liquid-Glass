import { readFile } from "node:fs/promises";
import { defineConfig } from "vitest/config";

/** Shaders ship as text: leave their comments, indents and blank lines out of the build. */
const shaders = () => ({
  name: "small-shaders",
  apply: "build" as const,
  enforce: "pre" as const,
  async load(id: string) {
    const [file = "", query] = id.split("?");
    if (query !== "raw" || !file.endsWith(".glsl")) return null;
    const code = (await readFile(file, "utf8"))
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\/\/.*$/gm, "")
      .replace(/^\s+|[ \t]+$/gm, "")
      .replace(/^(?!#).*$/gm, (line) => line.replace(/ *([=*/<>,;?:{}()|&]) */g, "$1"));
    return `export default ${JSON.stringify(code)}`;
  },
});

export default defineConfig({
  plugins: [shaders()],
  build: {
    target: "es2022",
    lib: { entry: { index: "src/index.ts", react: "src/react/index.ts" }, formats: ["es"] },
    rollupOptions: {
      external: [/^react(-dom)?(\/.*)?$/],
      // Next.js and other server-component apps need to be told that this entry runs in the browser.
      output: { banner: (chunk) => (chunk.isEntry && chunk.name === "react" ? '"use client";' : "") },
    },
  },
  worker: { format: "es", plugins: () => [shaders()] },
  // The tests came from a project that runs them through vite-plus.
  resolve: { alias: [{ find: "vite-plus/test", replacement: "vitest" }] },
  test: { include: ["test/**/*.test.{ts,tsx}"] },
});
