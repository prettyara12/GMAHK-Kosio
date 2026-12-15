import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
