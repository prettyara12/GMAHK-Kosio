import { Footer } from "@/components/tata-letak/footer";
import { HeaderPublik } from "@/components/tata-letak/header-publik";
import { NavBawah } from "@/components/tata-letak/nav-bawah";
import { TautanLewati } from "@/components/tata-letak/tautan-lewati";
import { AJAKAN_KUNJUNGAN, NAV_UTAMA } from "@/lib/navigasi";

import type { ReactNode } from "react";

/**
 * Tata letak rute publik (ARSITEKTUR §3): tautan lewati → header → isi utama → footer →
 * NavBawah (HP). Header transparan di atas Langit diaktifkan bersama Langit (KOS-102).
 * Data footer (alamat, kontak, media sosial) diisi dari Pengaturan di KOS-101.
 */
export default function TataLetakPublik({ children }: { children: ReactNode }) {
  return (
    // Kolom setinggi layar: footer tetap di bawah pada halaman pendek, dan NavBawah (sticky)
    // menempel di bawah layar sepanjang halaman.
    <div className="flex min-h-dvh flex-col">
      <TautanLewati />
      <HeaderPublik />
      <main id="utama" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      <NavBawah menu={NAV_UTAMA} ajakan={AJAKAN_KUNJUNGAN} />
    </div>
  );
}
