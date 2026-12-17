"use client";

import { usePathname } from "next/navigation";

import { AJAKAN_KUNJUNGAN, NAV_UTAMA } from "@/lib/navigasi";

import { Header } from "./header";

/**
 * Header situs publik dengan navigasi dari `lib/navigasi` dan halaman aktif dari URL.
 * Tombol `Aa` (Opsi Baca) ditambahkan di KOS-113; sebelum itu slotnya kosong agar tidak ada
 * tombol yang tidak berfungsi.
 */
export function HeaderPublik({ transparan = false }: { transparan?: boolean }) {
  const pathname = usePathname();
  return (
    <Header tautan={NAV_UTAMA} aktif={pathname} ajakan={AJAKAN_KUNJUNGAN} transparan={transparan} />
  );
}
