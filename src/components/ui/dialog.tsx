"use client";

import { XMarkIcon } from "@heroicons/react/20/solid";
import { Dialog as RadixDialog } from "radix-ui";

import { cx } from "@/lib/cx";

import type { ReactElement, ReactNode } from "react";

/**
 * Dialog dan Sheet di atas Radix Dialog (DESIGN-SYSTEM §5.1). Fokus terkunci di dalam panel,
 * Esc dan tombol Tutup menutup, lalu fokus kembali ke pemicu. Latar di belakangnya diberi
 * scrim hitam 25% (prototipe Opsi Baca) dan tidak bisa digulir.
 * - `Dialog`: panel di tengah, `rounded-md`, masuk skala .95 → 1 (100ms), keluar 75ms.
 * - `Sheet`: panel dari bawah layar untuk HP, naik 200ms ease-out, turun 150ms ease-in.
 *   Di layar ≥ 768px panel yang sama berdiri di tengah bawah dengan lebar terbatas.
 */
type PropsPanel = {
  /** Tombol pembuka, biasanya `<Button>`. Kosongkan bila dialog dikendalikan lewat `open`. */
  pemicu?: ReactElement;
  judul: string;
  /** Keterangan singkat di bawah judul, dibacakan saat panel terbuka. */
  deskripsi?: string;
  children?: ReactNode;
  /** Tombol aksi di kaki panel (mis. Batal + Simpan). */
  aksi?: ReactNode;
  open?: boolean;
  onOpenChange?: (terbuka: boolean) => void;
  className?: string;
};

type Varian = "tengah" | "bawah";

const KELAS_VARIAN: Record<Varian, string> = {
  tengah:
    "top-1/2 left-1/2 max-h-[calc(100dvh-1.5rem)] w-[min(28rem,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 menu-gerak rounded-menu",
  bawah:
    "inset-x-0 bottom-0 max-h-[85dvh] sheet-gerak rounded-t-menu pb-[max(1.5rem,env(safe-area-inset-bottom))] md:left-1/2 md:w-[min(32rem,100%)] md:-translate-x-1/2",
};

function Panel({
  varian,
  pemicu,
  judul,
  deskripsi,
  children,
  aksi,
  open,
  onOpenChange,
  className,
}: PropsPanel & { varian: Varian }) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      {pemicu ? <RadixDialog.Trigger asChild>{pemicu}</RadixDialog.Trigger> : null}
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-50 scrim-gerak bg-black/25" />
        <RadixDialog.Content
          // Tanpa deskripsi, Radix tidak perlu aria-describedby (menghindari peringatan).
          {...(deskripsi ? {} : { "aria-describedby": undefined })}
          className={cx(
            "fixed z-50 flex flex-col gap-4 overflow-y-auto bg-bg p-6 text-ink-body shadow-menu ring-1 ring-line outline-none",
            KELAS_VARIAN[varian],
            className,
          )}
        >
          {varian === "bawah" ? (
            <div
              aria-hidden="true"
              className="mx-auto -mt-2 h-1 w-10 shrink-0 rounded-full bg-line-strong"
            />
          ) : null}
          <div className="flex items-start gap-3">
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <RadixDialog.Title className="text-xl font-bold text-ink">{judul}</RadixDialog.Title>
              {deskripsi ? (
                <RadixDialog.Description className="text-sm">{deskripsi}</RadixDialog.Description>
              ) : null}
            </div>
            <RadixDialog.Close
              aria-label="Tutup"
              className="-mt-2 -mr-3 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-body transition-colors duration-(--dur-hover) ease-keluar hover:bg-surface-2 hover:text-ink"
            >
              <XMarkIcon aria-hidden="true" className="size-6" />
            </RadixDialog.Close>
          </div>
          {children}
          {aksi ? <div className="flex flex-wrap justify-end gap-3 pt-2">{aksi}</div> : null}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

export function Dialog(props: PropsPanel) {
  return <Panel varian="tengah" {...props} />;
}

export function Sheet(props: PropsPanel) {
  return <Panel varian="bawah" {...props} />;
}

/** Membungkus tombol di dalam `aksi` agar menutup panel saat diklik (mis. "Batal"). */
export function TutupPanel({ children }: { children: ReactElement }) {
  return <RadixDialog.Close asChild>{children}</RadixDialog.Close>;
}
