import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // `mizu-glass` is the source next door, as tsconfig.json says.
  resolve: { tsconfigPaths: true },
});
