import { readdirSync, readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { readProps } from "./props";

const from = new URL("../src/react/", import.meta.url);

/** `virtual:props`: the components' props and their comments, straight from the source. */
const props: Plugin = {
  name: "component-props",
  resolveId: (id) => (id === "virtual:props" ? "\0props" : null),
  load(id) {
    if (id !== "\0props") return null;
    const files = readdirSync(from).filter((name) => name.endsWith(".tsx"));
    const all = files.map((name) => readProps(readFileSync(new URL(name, from), "utf8")));
    return `export default ${JSON.stringify(Object.assign({}, ...all))}`;
  },
};

export default defineConfig({
  base: "./",
  plugins: [react(), props],
  // `mizu-glass` is the source next door, as tsconfig.json says.
  resolve: { tsconfigPaths: true },
});
