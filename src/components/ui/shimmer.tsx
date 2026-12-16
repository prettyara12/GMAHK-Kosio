import { cx } from "@/lib/cx";

import type { ReactNode } from "react";

/**
 * Kerangka memuat ala `LoadingList`/`LoadingDetail` Adventech (DESIGN-SYSTEM §5.1,
 * MOTION.md §4.6): bidang abu dengan sapuan terang 1,2 detik linear.
 * Pada kurangi-gerak/Save-Data animasi mati sehingga tampil abu statis.
 * Gradien di sini termasuk satu dari tiga tempat yang diizinkan.
 */
export function Shimmer({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cx("block shimmer rounded-sampul", className)} />;
}

type PropsMemuat = {
  /** Diumumkan ke pembaca layar. */
  label?: string;
  className?: string;
  children: ReactNode;
};

/** Pembungkus kerangka memuat: satu pengumuman status, kerangka di dalamnya disembunyikan. */
export function Memuat({ label = "Memuat…", className, children }: PropsMemuat) {
  return (
    <div role="status" aria-label={label} aria-busy="true" className={className}>
      {children}
    </div>
  );
}

/** Kerangka daftar: N baris judul + metadata (pola LoadingList). */
export function ShimmerDaftar({ baris = 3, label }: { baris?: number; label?: string }) {
  return (
    <Memuat label={label} className="flex flex-col gap-6">
      {Array.from({ length: baris }, (_, i) => (
        <div key={i} className="flex items-start gap-4">
          <Shimmer className="h-24 w-[4.5rem] shrink-0" />
          <div className="flex flex-1 flex-col gap-2 pt-1">
            <Shimmer className="h-6 w-3/4" />
            <Shimmer className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </Memuat>
  );
}
