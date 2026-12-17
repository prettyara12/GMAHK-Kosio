import { Bars3Icon, ChevronDownIcon } from "@heroicons/react/20/solid";
import NextLink from "next/link";

import { EntityLockup } from "@/components/identitas/entity-lockup";
import { ButtonLink } from "@/components/ui/button";
import { Menu } from "@/components/ui/menu";
import { cx } from "@/lib/cx";
import type { BerkasSimbol } from "@/lib/identitas";
import { hrefAktif, punyaAnak, semuaHref } from "@/lib/navigasi";
import type { ButirNav, TautanNav } from "@/lib/navigasi";

import { KulitHeader } from "./kulit-header";
import { MenuNavigasi } from "./menu-navigasi";

import type { Route } from "next";
import type { ComponentProps, ReactNode } from "react";

/**
 * Header ala Adventech `Header.vue` (DESIGN-SYSTEM §5.2): lockup di kiri, tautan + `Aa` +
 * tombol ajakan di kanan, garis bawah tipis `--color-line`, tanpa bayangan.
 * Selebar layar dengan padding samping `max(5vw, 12px)` seperti prototipe.
 * Batas lebarnya container query dalam rem (lebar header sendiri), jadi ikut ukuran baca:
 * - ≥ 64rem (1024px pada 100%): tautan utama; grup (Ibadah, Tentang) membuka menu.
 * - 48–64rem: tombol Menu membuka seluruh navigasi dalam sheet.
 * - < 48rem: hanya lockup dan `Aa`; navigasi ada di NavBawah.
 * Tombol ajakan tampil di 48–64rem dan mulai 80rem.
 * `transparan`: di atas Langit, lalu solid setelah digulir (KulitHeader, MOTION §4.4).
 */
export type TautanHeader = TautanNav;

type Props = {
  tautan: readonly ButirNav[];
  /** Pathname halaman yang sedang dibuka; tautan yang cocok diberi `aria-current="page"`. */
  aktif?: string;
  /** Tombol ajakan, mis. "Rencanakan kunjungan". */
  ajakan?: TautanHeader;
  /** Slot tombol `Aa` (Opsi Baca, KOS-113), biasanya `<TombolAa>` sebagai pemicu dialog. */
  opsiBaca?: ReactNode;
  transparan?: boolean;
  className?: string;
  berkasSimbol?: BerkasSimbol;
};

const KELAS_TAUTAN =
  "inline-flex min-h-[max(2.75rem,44px)] cursor-pointer items-center gap-1 font-bold whitespace-nowrap text-ink no-underline underline-offset-[3px] hover:underline aria-[current=page]:text-primary aria-[current=page]:underline data-aktif:text-primary data-aktif:underline";

export function Header({
  tautan,
  aktif,
  ajakan,
  opsiBaca,
  transparan,
  className,
  berkasSimbol,
}: Props) {
  const terpilih = aktif === undefined ? undefined : hrefAktif(semuaHref(tautan), aktif);
  return (
    <KulitHeader transparan={transparan} className={cx("@container", className)}>
      <div className="flex items-center gap-5 px-[max(5vw,0.75rem)] py-2">
        <EntityLockup href="/" berkasSimbol={berkasSimbol} className="mr-auto" />
        {tautan.length > 0 ? (
          <nav aria-label="Utama" className="hidden @5xl:block">
            <ul className="flex items-center gap-6">
              {tautan.map((b) => (
                <li key={b.label}>
                  {punyaAnak(b) ? (
                    <Menu
                      label={b.label}
                      sejajar="start"
                      butir={b.anak.map((a) => ({
                        jenis: "tautan" as const,
                        label: a.href === terpilih ? `${a.label} (halaman ini)` : a.label,
                        href: a.href,
                      }))}
                      pemicu={
                        <button
                          type="button"
                          data-aktif={b.anak.some((a) => a.href === terpilih) ? "" : undefined}
                          className={KELAS_TAUTAN}
                        >
                          {b.label}
                          <ChevronDownIcon aria-hidden="true" className="size-5" />
                        </button>
                      }
                    />
                  ) : (
                    <NextLink
                      href={b.href as Route}
                      aria-current={b.href === terpilih ? "page" : undefined}
                      className={KELAS_TAUTAN}
                    >
                      {b.label}
                    </NextLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        {tautan.length > 0 ? (
          <div className="hidden @3xl:block @5xl:hidden">
            <MenuNavigasi
              tautan={tautan}
              ajakan={ajakan}
              aktif={aktif}
              pemicu={
                <button type="button" className={KELAS_TAUTAN}>
                  <Bars3Icon aria-hidden="true" className="size-5" />
                  Menu
                </button>
              }
            />
          </div>
        ) : null}
        {opsiBaca}
        {ajakan ? (
          // Pembungkus: kelas `hidden` di tombol kalah oleh `inline-flex` bawaannya. Di
          // 64–80rem tempatnya dipakai navigasi (tautan "Kunjungi" menuju tujuan yang sama).
          <div className="hidden @3xl:block @5xl:hidden @7xl:block">
            <ButtonLink href={ajakan.href} className="whitespace-nowrap">
              {ajakan.label}
            </ButtonLink>
          </div>
        ) : null}
      </div>
    </KulitHeader>
  );
}

/**
 * Tombol `Aa` pembuka Opsi Baca (prototipe `.aa`): lingkaran 44px bergaris 2px warna teks.
 * Teruskan props-nya agar bisa menjadi pemicu `Dialog`/`Sheet`.
 */
export function TombolAa({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      // Nama memuat teks terlihat "Aa" (WCAG 2.5.3 label dalam nama).
      aria-label="Opsi baca (Aa)"
      title="Opsi baca"
      {...props}
      className={cx(
        "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-lg font-bold text-ink inset-ring-2 inset-ring-current transition-colors duration-(--dur-hover) ease-keluar hover:bg-surface-2",
        className,
      )}
    >
      <span aria-hidden="true">Aa</span>
    </button>
  );
}
