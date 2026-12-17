"use client";

import NextLink from "next/link";

import { kelasTombol } from "@/components/ui/button";
import { Sheet, TutupPanel } from "@/components/ui/dialog";
import { hrefAktif, punyaAnak, semuaHref } from "@/lib/navigasi";
import type { ButirNav, TautanNav } from "@/lib/navigasi";

import type { Route } from "next";
import type { ReactElement } from "react";

/**
 * Seluruh navigasi utama di dalam `Sheet`, untuk layar di bawah 1024px: dibuka dari butir
 * "Menu" NavBawah (HP) atau tombol Menu di Header (768–1023px). Grup tampil sebagai judul
 * kecil dengan anak-anaknya. Tautan menutup sheet saat dipilih.
 */
type Props = {
  pemicu: ReactElement;
  tautan: readonly ButirNav[];
  ajakan?: TautanNav;
  /** Pathname halaman yang sedang dibuka. */
  aktif?: string;
};

const KELAS_TAUTAN =
  "flex min-h-[max(2.75rem,44px)] items-center rounded-sampul px-3 font-bold text-ink no-underline hover:bg-surface-2 aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:underline-offset-[3px]";

export function MenuNavigasi({ pemicu, tautan, ajakan, aktif }: Props) {
  const terpilih = aktif === undefined ? undefined : hrefAktif(semuaHref(tautan), aktif);
  const tautanItem = (t: TautanNav) => (
    <li key={t.href}>
      <TutupPanel>
        <NextLink
          href={t.href as Route}
          aria-current={t.href === terpilih ? "page" : undefined}
          className={KELAS_TAUTAN}
        >
          {t.label}
        </NextLink>
      </TutupPanel>
    </li>
  );

  return (
    <Sheet pemicu={pemicu} judul="Menu">
      <nav aria-label="Menu" className="-mx-3 flex flex-col gap-4">
        <ul>{tautan.filter((b) => !punyaAnak(b)).map((b) => tautanItem(b as TautanNav))}</ul>
        {tautan.filter(punyaAnak).map((grup) => (
          <div key={grup.label}>
            <p className="px-3 pb-1 text-sm font-bold tracking-grup text-primary uppercase">
              {grup.label}
            </p>
            <ul>{grup.anak.map(tautanItem)}</ul>
          </div>
        ))}
      </nav>
      {ajakan ? (
        <TutupPanel>
          <NextLink href={ajakan.href as Route} className={kelasTombol("utama", "self-start")}>
            {ajakan.label}
          </NextLink>
        </TutupPanel>
      ) : null}
    </Sheet>
  );
}
