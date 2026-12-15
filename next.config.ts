import type { NextConfig } from "next";

// Halaman katalog komponen (`page.katalog.tsx`, rute /katalog) hanya ikut build
// non-produksi: lokal, CI, dan Vercel Preview. Build produksi (VERCEL_ENV=production)
// atau KATALOG=0 tidak memuatnya. Lihat docs/03-arsitektur/ARSITEKTUR.md §3.
const katalogAktif = process.env.KATALOG !== "0" && process.env.VERCEL_ENV !== "production";

const nextConfig: NextConfig = {
  pageExtensions: katalogAktif ? ["tsx", "ts", "katalog.tsx"] : ["tsx", "ts"],
  // Halaman publik: static shell + lubang dinamis (ARSITEKTUR §4).
  cacheComponents: true,
  // Pasangan Cache Components untuk proyek baru (anjuran Next.js 16.5).
  partialPrefetching: true,
  // React Compiler aktif (ARSITEKTUR §1).
  reactCompiler: true,
  typedRoutes: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        // Font di folder berversi (public/fonts/v<versi>/): aman di-cache selamanya.
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
