import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
    // Property-based tests can take a little longer than ordinary unit tests.
    testTimeout: 30000,
  },
});
