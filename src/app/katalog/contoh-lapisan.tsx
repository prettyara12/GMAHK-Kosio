"use client";

import {
  ArrowTopRightOnSquareIcon,
  EllipsisVerticalIcon,
  LinkIcon,
  PrinterIcon,
  ShareIcon,
} from "@heroicons/react/20/solid";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, Sheet, TutupPanel } from "@/components/ui/dialog";
import { Menu } from "@/components/ui/menu";
import { PenyediaToast, useToast } from "@/components/ui/toast";

import type { ReactNode } from "react";

/**
 * Contoh Menu, Dialog, Sheet, dan Toast untuk katalog (hanya pengembangan). Komponen klien
 * karena contoh-contohnya memanggil fungsi (aksi menu, tampilkan toast).
 */
export function ContohLapisan() {
  return (
    <PenyediaToast>
      <IsiContoh />
    </PenyediaToast>
  );
}

function IsiContoh() {
  const tampilkan = useToast();
  const [dialogTerbuka, setDialogTerbuka] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      <Baris label="Menu">
        <Menu
          pemicu={
            <Button varian="garis" ikon={<ShareIcon />}>
              Bagikan
            </Button>
          }
          butir={[
            {
              label: "Salin tautan",
              ikon: <LinkIcon />,
              onSelect: () => tampilkan({ judul: "Tautan disalin", jenis: "sukses" }),
            },
            { label: "Cetak", ikon: <PrinterIcon />, onSelect: () => {}, nonaktif: true },
            { jenis: "pemisah" },
            {
              jenis: "tautan",
              label: "Buka Sekolah Sabat",
              ikon: <ArrowTopRightOnSquareIcon />,
              href: "https://sabbath-school.adventech.io",
              eksternal: true,
            },
          ]}
        />
        <Menu
          label="Opsi lainnya"
          sejajar="end"
          pemicu={
            <button
              type="button"
              aria-label="Opsi lainnya"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-ink-body transition-colors duration-(--dur-hover) ease-keluar hover:bg-surface-2 hover:text-ink"
            >
              <EllipsisVerticalIcon aria-hidden="true" className="size-6" />
            </button>
          }
          butir={[
            { label: "Ubah", onSelect: () => tampilkan({ judul: "Mode ubah (contoh)" }) },
            { label: "Arsipkan", onSelect: () => tampilkan({ judul: "Diarsipkan (contoh)" }) },
          ]}
        />
      </Baris>

      <Baris label="Dialog dan Sheet">
        <Dialog
          open={dialogTerbuka}
          onOpenChange={setDialogTerbuka}
          pemicu={<Button>Opsi baca</Button>}
          judul="Opsi baca"
          deskripsi="Tema dan ukuran huruf berlaku untuk semua bacaan."
          aksi={
            <>
              <TutupPanel>
                <Button varian="teks">Batal</Button>
              </TutupPanel>
              <Button
                onClick={() => {
                  setDialogTerbuka(false);
                  tampilkan({ judul: "Opsi baca disimpan", jenis: "sukses" });
                }}
              >
                Simpan
              </Button>
            </>
          }
        >
          <div className="flex flex-col">
            <Checkbox label="Kurangi gerak" />
            <Checkbox label="Tampilkan nomor ayat" defaultChecked />
          </div>
        </Dialog>
        <Sheet
          pemicu={<Button varian="garis">Pilih minggu</Button>}
          judul="Pilih minggu"
          deskripsi="Pelajaran Sekolah Sabat triwulan ini (contoh)."
          aksi={
            <TutupPanel>
              <Button varian="teks">Tutup daftar</Button>
            </TutupPanel>
          }
        >
          <ol className="flex flex-col gap-2 text-base text-ink">
            <li>1. Minggu pertama (contoh)</li>
            <li>2. Minggu kedua (contoh)</li>
            <li>3. Minggu ketiga (contoh)</li>
          </ol>
        </Sheet>
      </Baris>

      <Baris label="Toast">
        <Button
          varian="garis"
          onClick={() =>
            tampilkan({ judul: "Jadwal diperbarui", deskripsi: "Ibadah khotbah mulai 10.30 WITA." })
          }
        >
          Info
        </Button>
        <Button
          varian="garis"
          onClick={() =>
            tampilkan({
              judul: "Pokok doa terkirim",
              deskripsi: "Hanya tim doa yang membacanya.",
              jenis: "sukses",
            })
          }
        >
          Sukses
        </Button>
        <Button
          varian="garis"
          onClick={() =>
            tampilkan({
              judul: "Gagal mengirim",
              deskripsi: "Periksa sambungan internet, lalu coba lagi.",
              jenis: "galat",
              aksi: {
                label: "Coba lagi",
                alt: "Kirim ulang lewat tombol Kirim di form",
                onClick: () => {},
              },
            })
          }
        >
          Galat
        </Button>
      </Baris>
    </div>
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
