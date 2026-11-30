import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Eigene Konfiguration ohne die Lovable/TanStack-Plugins: Unit-Tests brauchen nur den @-Alias.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { include: ["tests/unit/**/*.test.{ts,tsx}"], environment: "node" },
});
