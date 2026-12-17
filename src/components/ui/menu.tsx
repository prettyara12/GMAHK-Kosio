"use client";

import NextLink from "next/link";
import { DropdownMenu } from "radix-ui";

import { cx } from "@/lib/cx";

import type { Route } from "next";
import type { ReactElement, ReactNode } from "react";

/**
 * Menu tarik-turun ala Adventech `MenuItems` (DESIGN-SYSTEM §5.1): panel `rounded-md`,
 * bayangan menu + garis tipis, masuk 100ms dan keluar 75ms (`menu-gerak`). Radix mengurus
 * navigasi panah, ketik-untuk-mencari, Esc, dan fokus kembali ke pemicu.
 */
export type ButirMenu =
  | {
      jenis?: "aksi";
      label: string;
      /** Ikon Heroicons solid 20px, dekoratif. */
      ikon?: ReactNode;
      onSelect: () => void;
      nonaktif?: boolean;
    }
  | {
      jenis: "tautan";
      label: string;
      ikon?: ReactNode;
      href: string;
      /** Membuka situs lain di tab baru, dengan keterangan untuk pembaca layar. */
      eksternal?: boolean;
      nonaktif?: boolean;
    }
  | { jenis: "pemisah" };

type PropsMenu = {
  /** Tombol pembuka, biasanya `<Button>`. Radix menambahkan aria-haspopup dan aria-expanded. */
  pemicu: ReactElement;
  butir: ButirMenu[];
  /** Nama menu untuk pembaca layar bila berbeda dari teks pemicu. */
  label?: string;
  sejajar?: "start" | "center" | "end";
  className?: string;
};

export const KELAS_PANEL_MENU =
  "z-50 min-w-48 menu-gerak rounded-menu bg-bg p-1 text-ink shadow-menu ring-1 ring-line";

const KELAS_BUTIR =
  "flex min-h-[max(2.75rem,44px)] cursor-pointer items-center gap-3 rounded-sampul px-3 py-2 text-base text-ink no-underline outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-ink-body data-highlighted:bg-surface-2";

export function Menu({ pemicu, butir, label, sejajar = "start", className }: PropsMenu) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{pemicu}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={sejajar}
          sideOffset={4}
          collisionPadding={12}
          aria-label={label}
          className={cx(
            KELAS_PANEL_MENU,
            "max-h-(--radix-dropdown-menu-content-available-height) origin-(--radix-dropdown-menu-content-transform-origin) overflow-y-auto",
            className,
          )}
        >
          {butir.map((b, i) => {
            if (b.jenis === "pemisah") {
              return <DropdownMenu.Separator key={`pemisah-${i}`} className="my-1 h-px bg-line" />;
            }
            const isi = (
              <>
                {b.ikon ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex size-5 shrink-0 text-ink-body [&>svg]:size-full"
                  >
                    {b.ikon}
                  </span>
                ) : null}
                {b.label}
              </>
            );
            if (b.jenis === "tautan") {
              return (
                <DropdownMenu.Item key={b.label} asChild disabled={b.nonaktif}>
                  {b.eksternal ? (
                    <a
                      href={b.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={KELAS_BUTIR}
                    >
                      {isi} <span className="sr-only">(membuka situs lain)</span>
                    </a>
                  ) : (
                    <NextLink href={b.href as Route} className={KELAS_BUTIR}>
                      {isi}
                    </NextLink>
                  )}
                </DropdownMenu.Item>
              );
            }
            return (
              <DropdownMenu.Item
                key={b.label}
                disabled={b.nonaktif}
                onSelect={b.onSelect}
                className={KELAS_BUTIR}
              >
                {isi}
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
