import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Alias "@/..." dari tsconfig.json.
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup-vitest.ts"],
    include: ["src/**/*.test.{ts,tsx}", "tests/unit/**/*.test.{ts,tsx}"],
    // Jam dan zona waktu deterministik: test waktu wajib memakai vi.setSystemTime
    // dan menyebut Asia/Makassar secara eksplisit (docs/05-kualitas §2).
    env: { TZ: "UTC" },
    restoreMocks: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}", "src/**/*.d.ts"],
      // Ambang cakupan docs/05-kualitas §3; berlaku begitu modulnya ada.
      thresholds: {
        "src/lib/waktu/**": { lines: 90 },
        "src/lib/keamanan/**": { lines: 90 },
        "src/features/*/schema.ts": { lines: 90 },
      },
    },
  },
});
