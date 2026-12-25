import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { createServer, defineConfig, type Plugin, type Rollup } from "vite";
import { readProps } from "./props";

const from = new URL("../src/react/", import.meta.url);
const here = fileURLToPath(new URL("./", import.meta.url));
const root = fileURLToPath(new URL("../", import.meta.url));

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

type Bundle = Rollup.OutputBundle;
type Still = typeof import("./prerender");

/**
 * What a first visit waits for, all in one go. The page itself comes as HTML with its CSS, to be read
 * before any code has loaded (see `prerender.tsx`), and `still.js` asks for the photo and the code of
 * the page that was opened. The glass engine is asked for along with the page's code, not after it.
 */
const first: Plugin = {
  name: "first-visit",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler: async (html, { bundle }) => {
      if (!bundle) return html;
      // The same sources as the site's, run here by a server of their own.
      const server = await createServer({
        root: here,
        configFile: fileURLToPath(new URL("./vite.config.ts", import.meta.url)),
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
        appType: "custom",
        logLevel: "error",
      });
      try {
        const still = (await server.ssrLoadModule("/prerender.tsx")) as Still;
        return assemble(html, bundle, still);
      } finally {
        await server.close();
      }
    },
  },
};

/** The components' CSS is in the page already: read it there instead of loading it twice. */
const styles: Plugin = {
  name: "styles-from-page",
  apply: "build",
  enforce: "pre",
  transform(code, id) {
    if (!id.endsWith("/src/scene/styles.ts")) return null;
    const lean = code.replace(/^const css = `[\s\S]*?^`;$/m, () => 'const css = document.querySelector("style[data-lg-styles]")!.textContent;');
    if (lean === code) throw new Error("The components' CSS isn't where the docs' build looks for it");
    return lean;
  },
};

function assemble(html: string, bundle: Bundle, still: Still): string {
  const files = Object.values(bundle);
  /** Where the build put a file that the server knows by its own address. */
  const built = (address: string): string => {
    const path = decodeURIComponent(address).replace(/^\/@fs/, "");
    const file = path.startsWith(root) ? path : here + path.slice(1);
    const asset = files.find((item) => item.type === "asset" && item.originalFileNames.some((name) => resolve(here, name) === file));
    // Small ones are inside the code.
    return asset ? `./${asset.fileName}` : `data:image/${file.split(".").pop()};base64,${readFileSync(file).toString("base64")}`;
  };
  const chunk = (source: string) => files.find((item) => item.type === "chunk" && item.facadeModuleId === here + source) as Rollup.OutputChunk | undefined;
  const entry = files.find((item) => item.type === "chunk" && item.isEntry) as Rollup.OutputChunk;
  /** A chunk and what it imports that isn't on its way already. */
  const needs = (file: string, seen = new Set([entry.fileName, ...entry.imports])): string[] => {
    if (seen.has(file)) return [];
    seen.add(file);
    const item = bundle[file];
    return [file, ...(item?.type === "chunk" ? item.imports.flatMap((next) => needs(next, seen)) : [])];
  };
  const name = (file: string) => file.replace("assets/", "");
  const site = {
    from: "./assets/",
    texts: name(chunk("texts.ts")!.fileName),
    photos: Object.fromEntries(
      Object.entries(still.photos).map(([id, photo]) => [
        id,
        { ...photo, src: built(photo.src), sources: photo.sources.map((source) => ({ ...source, srcSet: built(source.srcSet) })) },
      ]),
    ),
    pages: Object.fromEntries(
      Object.entries(still.pages).map(([id, page]) => {
        const demo = chunk(`demos/${id}.tsx`);
        return [id, { ...page, files: demo ? needs(demo.fileName).map(name) : [] }];
      }),
    ),
  };
  const page = still.page().replace(/src="(\/[^"]+)"/g, (_, address: string) => `src="${built(address)}"`);
  const script = readFileSync(new URL("./still.js", import.meta.url), "utf8")
    .replace(/^ *\/\/.*\n/gm, "")
    .replace(/^ +/gm, "")
    .replace("SITE", () => JSON.stringify(site).replaceAll("<", "\\u003c"));
  const early = files.filter(({ fileName }) => /\/(client|capture|engine)-[^/]+\.js$/.test(fileName));
  const preloads = early.map(({ fileName }) => `<link rel="modulepreload" crossorigin href="./${fileName}">`).join("");
  return html
    .replace(/<link rel="stylesheet"[^>]*?href="\.\/([^"]+)"[^>]*>/, (_, file: string) => {
      const css = bundle[file];
      const own = css?.type === "asset" ? String(css.source) : "";
      return `${preloads}<style data-lg-styles="">${still.componentStyles()}</style><style>${own}</style>`;
    })
    .replace(/<div id="root"><\/div>/, () => `<div id="root">${page}</div><script>${script}</script>`);
}

export default defineConfig({
  base: "./",
  plugins: [react(), props, styles, first],
  // `liquidui` is the source next door, as tsconfig.json says.
  resolve: { tsconfigPaths: true },
});
