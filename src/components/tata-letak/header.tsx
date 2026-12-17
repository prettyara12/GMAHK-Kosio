import NextLink from "next/link";

import { EntityLockup } from "@/components/identitas/entity-lockup";
import { ButtonLink } from "@/components/ui/button";
import { cx } from "@/lib/cx";
import type { BerkasSimbol } from "@/lib/identitas";

import type { Route } from "next";
import type { ComponentProps, ReactNode } from "react";

/**
 * Header ala Adventech `Header.vue` (DESIGN-SYSTEM §5.2): lockup di kiri, tautan + `Aa` +
 * tombol ajakan di kanan, garis bawah tipis `--color-line`, tanpa bayangan.
 * Selebar layar dengan padding samping `max(5vw, 12px)` seperti prototipe. Tautan tampil mulai
 * 1024px (di bawahnya NavBawah, KOS-007). Tombol ajakan tampil di 768–1023px dan mulai 1280px.
 * HP hanya menampilkan "Jemaat Kosio" dan `Aa` (ARAH-VISUAL §8).
 * Perilaku transparan di atas Langit lalu solid setelah digulir dibuat di KOS-007.
 */
export type TautanHeader = { label: string; href: string };

type Props = {
  tautan: TautanHeader[];
  /** Tautan halaman yang sedang dibuka, diberi `aria-current="page"`. */
  aktif?: string;
  /** Tombol ajakan, mis. "Rencanakan kunjungan". */
  ajakan?: TautanHeader;
  /** Slot tombol `Aa` (Opsi Baca, KOS-113), biasanya `<TombolAa>` sebagai pemicu dialog. */
  opsiBaca?: ReactNode;
  className?: string;
  berkasSimbol?: BerkasSimbol;
};

export function Header({ tautan, aktif, ajakan, opsiBaca, className, berkasSimbol }: Props) {
  return (
    <header className={cx("border-b border-line bg-bg", className)}>
      <div className="flex items-center gap-5 px-[max(5vw,0.75rem)] py-2">
        <EntityLockup href="/" berkasSimbol={berkasSimbol} className="mr-auto" />
        {tautan.length > 0 ? (
          <nav aria-label="Utama" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {tautan.map((t) => (
                <li key={t.href}>
                  <NextLink
                    href={t.href as Route}
                    aria-current={t.href === aktif ? "page" : undefined}
                    className="inline-flex min-h-[max(2.75rem,44px)] items-center font-bold whitespace-nowrap text-ink no-underline underline-offset-[3px] hover:underline aria-[current=page]:text-primary aria-[current=page]:underline"
                  >
                    {t.label}
                  </NextLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        {opsiBaca}
        {ajakan ? (
          // Pembungkus: kelas `hidden` di tombol kalah oleh `inline-flex` bawaannya. Di
          // 1024–1279px tempatnya dipakai navigasi (tautan "Kunjungi" menuju tujuan yang sama).
          <div className="hidden md:block lg:hidden xl:block">
            <ButtonLink href={ajakan.href} className="whitespace-nowrap">
              {ajakan.label}
            </ButtonLink>
          </div>
        ) : null}
      </div>
    </header>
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
