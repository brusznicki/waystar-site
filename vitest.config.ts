import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

// Coverage floor: set at the starter level on 2026-12-10 (ticket `test-coverage`). Raise it when coverage rises;
// never lower it to get green.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
      include: ["src/**/*.test.{ts,tsx}"],
      coverage: {
        provider: "v8",
        include: ["src/**/*.{ts,tsx}"],
        exclude: ["src/**/*.test.{ts,tsx}", "src/test/**", "src/main.tsx"],
        reporter: ["text", "text-summary"],
        thresholds: { lines: 90, statements: 90, functions: 90, branches: 90 },
      },
    },
  }),
);
