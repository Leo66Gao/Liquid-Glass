import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const src = (path: string) => fileURLToPath(new URL(`../src/${path}`, import.meta.url));

// The showcase runs on the source, so an edit to the glass shows at once.
export default defineConfig({
  plugins: [react()],
  base: "./",
  resolve: {
    alias: [
      { find: "mizu-glass/react", replacement: src("react/index.ts") },
      { find: /^mizu-glass$/, replacement: src("index.ts") },
    ],
  },
  worker: { format: "es" },
});
