import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // `liquidui` is the source next door, as tsconfig.json says.
  resolve: { tsconfigPaths: true },
});
