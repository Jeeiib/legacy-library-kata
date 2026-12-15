import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    coverage: {
      provider: "v8",
      include: ["src/**"],
      // Point d'entrée Express, non testé.
      exclude: ["src/server.ts"],
      thresholds: { lines: 80 },
      reporter: ["text-summary", "json-summary"],
    },
  },
});
