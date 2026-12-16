import { CalendarDaysIcon, MapPinIcon } from "@heroicons/react/20/solid";

import { Button, ButtonLink } from "@/components/ui/button";
import { LabelGrup } from "@/components/ui/label-grup";
import { Link } from "@/components/ui/link";
import { Memuat, Shimmer, ShimmerDaftar } from "@/components/ui/shimmer";

import { PengaturTampilan } from "./pengatur-tampilan";

import type { Metadata } from "next";
import type { ReactNode } from "react";

// Katalog komponen pengganti Storybook (KOS-005). Tidak ikut build produksi:
// lihat pageExtensions di next.config.ts. Isi di halaman ini adalah CONTOH.
export const metadata: Metadata = {
  title: "Katalog komponen",
  robots: { index: false, follow: false },
};

export default function Katalog() {
  return (
    <main className="mx-auto flex max-w-halaman flex-col gap-12 px-3 py-10 lg:px-24">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-black">Katalog komponen</h1>
        <p className="max-w-baca">
          Semua komponen dasar dalam setiap state. Isi di halaman ini adalah contoh. Halaman ini
          tidak ikut build produksi.
        </p>
        <PengaturTampilan />
      </header>

      <Bagian judul="Button">
        <Baris label="Varian">
          <Button>Simpan</Button>
          <Button varian="garis">Bagikan ke WhatsApp</Button>
          <Button varian="teks">Batal</Button>
          <Button varian="ajakan">Rencanakan kunjungan</Button>
        </Baris>
        <Baris label="Dengan ikon">
          <Button ikon={<CalendarDaysIcon />}>Tambah ke kalender</Button>
          <Button varian="garis" ikon={<MapPinIcon />}>
            Arah ke gereja
          </Button>
        </Baris>
        <Baris label="Nonaktif dan memuat">
          <Button disabled>Simpan</Button>
          <Button varian="garis" disabled>
            Bagikan
          </Button>
          <Button memuat>Simpan</Button>
        </Baris>
        <Baris label="Sebagai tautan">
          <ButtonLink href="/">Ke beranda</ButtonLink>
          <ButtonLink href="https://sabbath-school.adventech.io/in" eksternal varian="garis">
            Baca di Sabbath School
          </ButtonLink>
        </Baris>
      </Bagian>

      <Bagian judul="Link">
        <p className="max-w-baca">
          Tautan isi selalu bergaris bawah, misalnya <Link href="/">halaman beranda</Link>, dan
          tautan ke situs lain seperti{" "}
          <Link href="https://sabbath-school.adventech.io/in" eksternal>
            Sabbath School
          </Link>{" "}
          diberi tanda panah.
        </p>
        <nav aria-label="Contoh navigasi" className="flex gap-6">
          <Link href="/" varian="navigasi">
            Kunjungi
          </Link>
          <Link href="/" varian="navigasi">
            Ibadah
          </Link>
          <Link href="/" varian="navigasi">
            Warta
          </Link>
        </nav>
      </Bagian>

      <Bagian judul="LabelGrup">
        <LabelGrup judul="Sabat ini" level={3} />
        <LabelGrup judul="Kegiatan mendatang" level={3} lihatSemua={{ href: "/" }} />
      </Bagian>

      <Bagian judul="Shimmer">
        <ShimmerDaftar baris={2} label="Memuat contoh daftar" />
        <Memuat label="Memuat contoh kartu" className="flex max-w-sm flex-col gap-3">
          <Shimmer className="aspect-video w-full" />
          <Shimmer className="h-6 w-2/3" />
        </Memuat>
      </Bagian>
    </main>
  );
}

function Bagian({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`bagian-${judul}`} className="flex flex-col gap-6">
      <h2 id={`bagian-${judul}`} className="text-2xl font-bold">
        {judul}
      </h2>
      {children}
    </section>
  );
}

function Baris({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-bold text-ink-strong">{label}</p>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}
