import { Band } from "@/components/tata-letak/band";
import { Footer } from "@/components/tata-letak/footer";
import { Header } from "@/components/tata-letak/header";
import { NavBawah } from "@/components/tata-letak/nav-bawah";
import { TautanLewati } from "@/components/tata-letak/tautan-lewati";
import { ButtonLink } from "@/components/ui/button";
import { LabelGrup } from "@/components/ui/label-grup";
import { AJAKAN_KUNJUNGAN, NAV_UTAMA } from "@/lib/navigasi";

import { PengaturTampilan } from "../pengatur-tampilan";

import type { Metadata } from "next";

// Contoh halaman penuh untuk tata letak publik (KOS-007): header transparan di atas
// tempat Langit, menjadi solid setelah digulir, Band, Footer, dan NavBawah HP.
// Tidak ikut build produksi (pageExtensions). Semua isi adalah CONTOH.
export const metadata: Metadata = {
  title: "Katalog: tata letak",
  robots: { index: false, follow: false },
};

export default function KatalogTataLetak() {
  return (
    <div className="flex min-h-dvh flex-col">
      <TautanLewati />
      <Header tautan={NAV_UTAMA} aktif="/" ajakan={AJAKAN_KUNJUNGAN} transparan />
      <main id="utama" tabIndex={-1} className="flex-1 outline-none">
        {/* Tempat Langit (KOS-102). Tanpa gradien: gradien hanya milik komponen Langit. */}
        <div
          data-tempat-langit=""
          className="skema-langit flex min-h-[min(94svh,53.75rem)] flex-col justify-end bg-aksen-50 px-[max(5vw,0.75rem)] pt-28 pb-16 text-ink"
        >
          <div className="mx-auto w-full max-w-halaman">
            <p className="text-lg font-bold">Tempat Langit Kosio (KOS-102)</p>
            <h1 className="mt-2 max-w-[13ch] text-hero font-black text-ink">
              Contoh tata letak publik
            </h1>
            <p className="mt-4 max-w-baca text-lg">
              Header di atas transparan. Gulir lebih dari 24px dan header menjadi putih bergaris.
            </p>
          </div>
        </div>
        <Band aria-labelledby="judul-polos">
          <LabelGrup judul="Seksi polos" level={2} id="judul-polos" />
          <p className="max-w-baca">
            Band polos memakai latar halaman. Ganti tema dan ukuran baca di bawah ini untuk melihat
            seluruh tata letak.
          </p>
          <div className="mt-6">
            <PengaturTampilan />
          </div>
        </Band>
        <Band bidang="aksen-800" aria-labelledby="judul-warta">
          <LabelGrup
            judul="Warta Sabat (contoh)"
            level={2}
            id="judul-warta"
            lihatSemua={{ href: "/katalog/tata-letak" }}
          />
          <p className="text-3xl font-black text-ink">Sabtu, 19 Desember 2026</p>
          <p className="mt-3 max-w-baca">Band aksen-800 untuk warta dan ajakan.</p>
          <div className="mt-6">
            <ButtonLink href="/katalog/tata-letak">Unduh warta</ButtonLink>
          </div>
        </Band>
        <Band aria-labelledby="judul-undang" className="min-h-[60vh]">
          <h2 id="judul-undang" className="max-w-[18ch] text-3xl font-black">
            Anda diundang, apa pun latar belakang Anda.
          </h2>
          <p className="mt-3 max-w-baca text-lg">
            Seksi panjang ini memberi ruang gulir agar header solid dan NavBawah terlihat.
          </p>
        </Band>
      </main>
      <Footer catatan="Isi halaman ini contoh." />
      <NavBawah menu={NAV_UTAMA} ajakan={AJAKAN_KUNJUNGAN} aktif="/" />
    </div>
  );
}
