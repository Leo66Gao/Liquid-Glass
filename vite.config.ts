import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    target: "es2022",
    lib: { entry: { index: "src/index.ts", react: "src/react/index.ts" }, formats: ["es"] },
    rollupOptions: { external: [/^react(-dom)?(\/.*)?$/] },
  },
  worker: { format: "es" },
  // The tests came from a project that runs them through vite-plus.
  resolve: { alias: [{ find: "vite-plus/test", replacement: "vitest" }] },
  test: { include: ["test/**/*.test.{ts,tsx}"] },
});
