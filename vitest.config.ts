import path from "node:path";
import { defineConfig } from "vitest/config";

// Separate from vite.config.ts because the Cloudflare plugin rejects the
// environment options Vitest sets.
export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
  },
});
