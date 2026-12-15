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
};

export default nextConfig;
