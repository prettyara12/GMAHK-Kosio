"use client";

import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from "@heroicons/react/20/solid";
import { Toast as RadixToast } from "radix-ui";
import { createContext, useCallback, useContext, useState } from "react";

import { cx } from "@/lib/cx";

import type { ReactNode } from "react";

/**
 * Toast: pesan singkat setelah sebuah aksi (DESIGN-SYSTEM §5.1). Panel memakai pola menu
 * Adventech (`rounded-md`, bayangan menu, masuk 100ms, keluar 75ms) dan muncul di bawah
 * layar (tengah di HP, kanan bawah di desktop). Radix mengumumkannya lewat live region,
 * menjeda hitung mundur saat disorot atau difokus, dan F8 memindahkan fokus ke daftar toast.
 * Galat memakai jenis `foreground` (diumumkan segera) dan tampil lebih lama.
 */
export type JenisToast = "info" | "sukses" | "galat";

export type IsiToast = {
  judul: string;
  deskripsi?: string;
  jenis?: JenisToast;
  /** Satu aksi opsional (mis. "Urungkan"). `alt` menjelaskan cara lain untuk pembaca layar. */
  aksi?: { label: string; alt: string; onClick: () => void };
};

type ToastAktif = IsiToast & { id: number; terbuka: boolean };

const KonteksToast = createContext<((isi: IsiToast) => void) | null>(null);

const IKON: Record<JenisToast, { ikon: typeof InformationCircleIcon; warna: string }> = {
  info: { ikon: InformationCircleIcon, warna: "text-primary" },
  sukses: { ikon: CheckCircleIcon, warna: "text-success" },
  galat: { ikon: ExclamationCircleIcon, warna: "text-danger" },
};

let idBerikut = 0;

export function PenyediaToast({ children }: { children: ReactNode }) {
  const [daftar, setDaftar] = useState<ToastAktif[]>([]);

  const tampilkan = useCallback((isi: IsiToast) => {
    idBerikut += 1;
    setDaftar((d) => [...d, { ...isi, id: idBerikut, terbuka: true }]);
  }, []);

  const ubahTerbuka = (id: number, terbuka: boolean) => {
    // Tandai tertutup dulu agar animasi keluar berjalan, lalu buang dari daftar.
    setDaftar((d) => d.map((t) => (t.id === id ? { ...t, terbuka } : t)));
    if (!terbuka) setTimeout(() => setDaftar((d) => d.filter((t) => t.id !== id)), 300);
  };

  return (
    <KonteksToast.Provider value={tampilkan}>
      <RadixToast.Provider label="Notifikasi" swipeDirection="right">
        {children}
        {daftar.map((t) => {
          const jenis = t.jenis ?? "info";
          const { ikon: Ikon, warna } = IKON[jenis];
          return (
            <RadixToast.Root
              key={t.id}
              open={t.terbuka}
              onOpenChange={(terbuka) => ubahTerbuka(t.id, terbuka)}
              type={jenis === "galat" ? "foreground" : "background"}
              duration={jenis === "galat" ? 8000 : 5000}
              className={cx(
                "flex items-start gap-3 rounded-menu bg-bg py-3 pr-2 pl-4 text-ink shadow-menu ring-1 ring-line",
                "menu-gerak data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-(--radix-toast-swipe-end-x) data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x)",
              )}
            >
              <Ikon aria-hidden="true" className={cx("mt-0.5 size-6 shrink-0", warna)} />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5 py-0.5">
                <RadixToast.Title className="text-base font-bold">{t.judul}</RadixToast.Title>
                {t.deskripsi ? (
                  <RadixToast.Description className="text-sm text-ink-body">
                    {t.deskripsi}
                  </RadixToast.Description>
                ) : null}
                {t.aksi ? (
                  <RadixToast.Action
                    altText={t.aksi.alt}
                    onClick={t.aksi.onClick}
                    className="-ml-3 inline-flex min-h-[max(2.75rem,44px)] cursor-pointer items-center self-start rounded-full px-3 teks-tombol font-bold text-primary uppercase hover:underline"
                  >
                    {t.aksi.label}
                  </RadixToast.Action>
                ) : null}
              </div>
              <RadixToast.Close
                aria-label="Tutup"
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-body transition-colors duration-(--dur-hover) ease-keluar hover:bg-surface-2 hover:text-ink"
              >
                <XMarkIcon aria-hidden="true" className="size-5" />
              </RadixToast.Close>
            </RadixToast.Root>
          );
        })}
        <RadixToast.Viewport
          label="Notifikasi ({hotkey})"
          className="fixed inset-x-0 bottom-(--tinggi-nav-bawah,0px) z-50 m-0 flex list-none flex-col gap-2 p-3 outline-none md:left-auto md:w-[min(26rem,100%)] md:p-6"
        />
      </RadixToast.Provider>
    </KonteksToast.Provider>
  );
}

/** Mengembalikan fungsi `tampilkan(isi)`. Harus dipakai di dalam `PenyediaToast`. */
export function useToast() {
  const tampilkan = useContext(KonteksToast);
  if (!tampilkan) throw new Error("useToast harus dipakai di dalam <PenyediaToast>.");
  return tampilkan;
}
