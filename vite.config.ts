import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Vite is the build tool + dev server. `@` is a shortcut for the src folder
// so imports read `@/lib/...` instead of long relative paths.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  server: { port: 5173, open: true },
});
