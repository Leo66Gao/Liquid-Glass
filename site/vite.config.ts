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

/** The glass engine loads on its own, after the page's code. Ask for it, and the first photo, right away. */
const early: Plugin = {
  name: "early",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler: (_, { bundle }) =>
      Object.keys(bundle ?? {}).flatMap((file) =>
        /\/(client|capture|engine)-[^/]+\.js$/.test(file)
          ? [{ tag: "link", attrs: { rel: "modulepreload", crossorigin: true, href: `./${file}` }, injectTo: "head" as const }]
          : [],
      ),
  },
};

export default defineConfig({
  base: "./",
  plugins: [react(), props, early],
  // `liquidui` is the source next door, as tsconfig.json says.
  resolve: { tsconfigPaths: true },
});
