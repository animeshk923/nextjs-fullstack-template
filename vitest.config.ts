import { defineConfig } from "vitest/config";
import { resolve } from "path";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/**",
        "dist/**",
        "**/*.d.ts",
        "**/*.config.*",
        "**/tests/**",
      ],
    },
  },
  resolve: {
    alias: {
      "@campus-vault/config": resolve(__dirname, "./packages/config/src"),
      "@campus-vault/types": resolve(__dirname, "./packages/types/src"),
      "@campus-vault/db": resolve(__dirname, "./packages/db/src"),
      "@campus-vault/auth": resolve(__dirname, "./packages/auth/src"),
      "@campus-vault/core": resolve(__dirname, "./packages/core/src"),
      "@campus-vault/ui": resolve(__dirname, "./packages/ui/src"),
    },
  },
});
