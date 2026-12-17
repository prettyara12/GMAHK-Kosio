import { CalendarDaysIcon, MapPinIcon } from "@heroicons/react/20/solid";

import { CreationGrid, KolomHari } from "@/components/identitas/creation-grid";
import { EntityLockup } from "@/components/identitas/entity-lockup";
import { Band } from "@/components/tata-letak/band";
import { Footer } from "@/components/tata-letak/footer";
import { Header, TombolAa } from "@/components/tata-letak/header";
import { Button, ButtonLink } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DaftarBernomor } from "@/components/ui/daftar-bernomor";
import { Dialog } from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { KartuInfo } from "@/components/ui/kartu-info";
import { Kredit } from "@/components/ui/kredit";
import { LabelGrup } from "@/components/ui/label-grup";
import { Link } from "@/components/ui/link";
import { Sampul } from "@/components/ui/sampul";
import { Select } from "@/components/ui/select";
import { Memuat, Shimmer, ShimmerDaftar } from "@/components/ui/shimmer";

import { ContohLapisan } from "./contoh-lapisan";
import { PengaturTampilan } from "./pengatur-tampilan";

import type { Metadata } from "next";
import type { ReactNode } from "react";

// Katalog komponen pengganti Storybook (KOS-005). Tidak ikut build produksi:
// lihat pageExtensions di next.config.ts. Isi di halaman ini adalah CONTOH.
// Sampul dirujuk lewat URL penerbit (ADR-013), tidak disalin ke repo.
const SAMPUL_ADVENTECH =
  "https://raw.githubusercontent.com/Adventech/sabbath-school-lessons/stage/src/in/2026-04/cover.png";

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

      <Bagian judul="Identitas">
        <Baris label="EntityLockup">
          <EntityLockup href="/" />
        </Baris>
        <p className="max-w-baca text-sm">
          Simbol resmi Advent belum tampil karena berkas resminya belum diterima. Komponen
          AdventistSymbol tidak menampilkan logo pengganti (lihat src/lib/identitas.ts).
        </p>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-bold text-ink-strong">Header</p>
          <Header
            tautan={[
              { label: "Kunjungi", href: "/katalog#kunjungi" },
              {
                label: "Ibadah",
                anak: [
                  { label: "Jadwal ibadah", href: "/katalog" },
                  { label: "Warta jemaat", href: "/katalog#warta" },
                ],
              },
              { label: "Kegiatan", href: "/katalog#kegiatan" },
              { label: "Khotbah", href: "/katalog#khotbah" },
              {
                label: "Tentang",
                anak: [
                  { label: "Tentang kami", href: "/katalog#tentang" },
                  { label: "Kontak", href: "/katalog#kontak" },
                ],
              },
            ]}
            aktif="/katalog"
            ajakan={{ label: "Rencanakan kunjungan", href: "/katalog#kunjungi" }}
            opsiBaca={
              <Dialog
                pemicu={<TombolAa />}
                judul="Opsi baca"
                deskripsi="Opsi Baca lengkap dibuat di KOS-113 (contoh)."
              />
            }
          />
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-bold text-ink-strong">CreationGrid (Seminggu di Kosio)</p>
          <CreationGrid label="Jadwal Minggu sampai Jumat (contoh)">
            <KolomHari nama="Minggu" />
            <KolomHari nama="Senin" />
            <KolomHari nama="Selasa" />
            <KolomHari nama="Rabu" aktif>
              <AcaraHari jam="18.30" nama="Ibadah doa (contoh)" />
            </KolomHari>
            <KolomHari nama="Kamis" />
            <KolomHari nama="Jumat">
              <AcaraHari jam="18.00" nama="Vesper (contoh)" />
            </KolomHari>
          </CreationGrid>
        </div>
      </Bagian>

      <Bagian judul="Tata letak">
        <p className="max-w-baca">
          Header transparan di atas Langit, tautan lewati, dan NavBawah HP terlihat utuh di{" "}
          <Link href="/katalog/tata-letak">contoh halaman penuh</Link>.
        </p>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-bold text-ink-strong">Band: polos, aksen-800, aksen-900</p>
          <div className="-mx-3 overflow-hidden rounded-panel ring-1 ring-line lg:mx-0">
            <Band aria-label="Contoh band polos">
              <LabelGrup judul="Polos" level={3} className="mb-2" />
              <p className="max-w-baca">Latar halaman, untuk sebagian besar seksi.</p>
            </Band>
            <Band bidang="aksen-800" aria-label="Contoh band aksen-800">
              <LabelGrup
                judul="Contoh band warta"
                level={3}
                className="mb-2"
                lihatSemua={{ href: "/katalog" }}
              />
              <p className="text-3xl font-black text-ink">Bidang tenang aksen-800</p>
              <p className="mt-2 max-w-baca">
                Judul putih, isi aksen-50, <Link href="/katalog">tautan putih</Link>, dan tombol
                putih.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Button>Unduh warta</Button>
                <Button varian="garis">Bagikan</Button>
              </div>
            </Band>
            <Band bidang="aksen-900" aria-label="Contoh band aksen-900">
              <p className="font-bold text-ink">Bidang tergelap aksen-900</p>
              <p className="mt-2 max-w-baca">Dipakai footer dan langit malam.</p>
            </Band>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-bold text-ink-strong">Footer</p>
          <div className="-mx-3 overflow-hidden rounded-panel lg:mx-0">
            <Footer catatan="Isi footer ini contoh." />
          </div>
        </div>
      </Bagian>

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

      <Bagian judul="Sampul">
        <Baris label="Folio: gambar dari URL penerbit, warna konten, gambar gagal">
          <Sampul
            judul="Karunia Nubuat"
            meta="Okt · Nov · Des 2026"
            gambar={{ src: SAMPUL_ADVENTECH, alt: "" }}
            href="https://sabbath-school.adventech.io/in/2026-04"
            eksternal
          />
          <Sampul
            judul="Seri Daniel"
            meta="Seri khotbah"
            warnaKonten="var(--color-aksen-1000)"
            href="/"
          />
          <Sampul
            judul="Warta Sabat"
            meta="19 Des"
            gambar={{ src: "/sampul-rusak.png", alt: "" }}
          />
        </Baris>
        <Baris label="Square, tanpa tautan">
          <Sampul varian="square" judul="Pemuda Advent" meta="Pelayanan" />
        </Baris>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <Sampul varian="tile" judul="Kebaktian kebangunan rohani" meta="27 Desember" href="/" />
          <Sampul
            varian="tile"
            judul="Bakti sosial Dorkas"
            meta="3 Januari"
            warnaKonten="var(--color-aksen-800)"
            href="/"
          />
        </div>
        <Sampul varian="banner" judul="Kemah Pathfinder" meta="Banner" />
      </Bagian>

      <Bagian judul="DaftarBernomor">
        <Baris label="Pelajaran (butir aktif dalam lingkaran)">
          <DaftarBernomor
            className="max-w-baca"
            labelAktif="minggu ini"
            butir={[
              { nomor: 11, judul: "Nubuat dan sejarah", href: "/", keterangan: "5–11 Des" },
              {
                nomor: 12,
                judul: "Wahyu nubuat akhir zaman",
                href: "/",
                keterangan: "12–18 Des",
                aktif: true,
              },
              { nomor: 13, judul: "Berkat dari Firman", href: "/", keterangan: "19–25 Des" },
            ]}
          />
        </Baris>
        <Baris label="Tata ibadah (nomor berupa jam, tanpa tautan)">
          <DaftarBernomor
            className="max-w-baca"
            butir={[
              { nomor: "09.00", judul: "Sekolah Sabat", keterangan: "Lagu 12 · Petugas contoh" },
              { nomor: "10.45", judul: "Ibadah khotbah", keterangan: "Lagu 214 · Petugas contoh" },
            ]}
          />
        </Baris>
      </Bagian>

      <Bagian judul="KartuInfo">
        <div className="grid max-w-baca gap-3">
          <KartuInfo judul="Tentang pelajaran ini" deskripsi="Penerbit dan atribusi" href="/" />
          <KartuInfo
            judul="Sabbath School"
            href="https://sabbath-school.adventech.io/in"
            eksternal
          />
        </div>
      </Bagian>

      <Bagian judul="Kredit">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <Sampul judul="Seri Daniel" meta="Seri khotbah" level={3} />
          <Kredit
            orang={[
              { nama: "Nama Pengkhotbah (contoh)", peran: "Pengkhotbah" },
              { nama: "Nama Penyunting (contoh)", peran: "Penyunting" },
            ]}
          />
        </div>
      </Bagian>

      <Bagian judul="Form">
        <form className="grid max-w-baca gap-6" action="#">
          <Input label="Nama lengkap" name="nama" autoComplete="name" wajib />
          <Input
            label="Nomor WhatsApp"
            name="wa"
            type="tel"
            inputMode="tel"
            deskripsi="Contoh: 0812 3456 7890"
          />
          <Input
            label="Surel"
            name="surel"
            type="email"
            defaultValue="contoh@"
            galat="Alamat surel belum lengkap. Periksa bagian setelah tanda @."
          />
          <Input label="Kode undangan" name="kode" defaultValue="KOSIO-01" disabled />
          <Textarea label="Pokok doa" name="doa" deskripsi="Hanya dibaca tim doa." />
          <Select
            label="Acara yang ingin dihadiri"
            name="acara"
            pilihan={[
              { nilai: "sekolah-sabat", label: "Sekolah Sabat" },
              { nilai: "khotbah", label: "Ibadah khotbah" },
              { nilai: "pa", label: "Pendalaman Alkitab (penuh)", nonaktif: true },
            ]}
          />
          <Select
            label="Jumlah tamu"
            name="tamu"
            galat="Pilih jumlah tamu agar kami bisa menyiapkan tempat duduk."
            pilihan={[
              { nilai: "1", label: "1 orang" },
              { nilai: "2", label: "2 orang" },
            ]}
          />
          <Select label="Tidak tersedia" pilihan={[]} disabled />
          <div className="flex flex-col">
            <Checkbox label="Ingatkan saya sehari sebelumnya" name="ingatkan" defaultChecked />
            <Checkbox label="Semua acara" checked="indeterminate" />
            <Checkbox
              label="Saya setuju data dipakai untuk mengatur kunjungan"
              deskripsi="Data tidak dibagikan ke pihak lain."
              galat="Centang persetujuan untuk melanjutkan."
              wajib
            />
            <Checkbox label="Pilihan terkunci" disabled />
          </div>
        </form>
      </Bagian>

      <Bagian judul="Menu, Dialog, Sheet, Toast">
        <ContohLapisan />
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

function AcaraHari({ jam, nama }: { jam: string; nama: string }) {
  return (
    <ul className="flex flex-col gap-2 text-sm">
      <li>
        <time className="block font-bold">{jam}</time> {nama}
      </li>
    </ul>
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
