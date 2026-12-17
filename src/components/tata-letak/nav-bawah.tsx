"use client";

import { Bars3Icon, CalendarDaysIcon, HomeIcon, NewspaperIcon } from "@heroicons/react/24/outline";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { cx } from "@/lib/cx";
import { NAV_BAWAH, hrefAktif } from "@/lib/navigasi";
import type { ButirNav, TautanNav } from "@/lib/navigasi";

import { MenuNavigasi } from "./menu-navigasi";

import type { Route } from "next";

/**
 * NavBawah (DESIGN-SYSTEM §5.3, prototipe `.navbawah`): bilah bawah HP di bawah 48rem dengan
 * empat tujuan Beranda · Ibadah · Warta · Menu (ARSITEKTUR-INFORMASI §2). Ikon Heroicons
 * outline 24px + label tebal, butir aktif `primary` dengan `aria-current="page"`.
 * Menempel di bawah layar lewat `sticky` di akhir `<body>`, jadi isi terakhir halaman tidak
 * tertutup tanpa perlu ruang cadangan. Tingginya diumumkan sebagai `--tinggi-nav-bawah`
 * agar lapisan tetap (mis. Toast) muncul di atasnya.
 */
const IKON = { beranda: HomeIcon, ibadah: CalendarDaysIcon, warta: NewspaperIcon } as const;

type Props = {
  /** Isi sheet "Menu": seluruh navigasi utama. */
  menu: readonly ButirNav[];
  ajakan?: TautanNav;
  /** Pathname pengganti (katalog). Bawaan: rute yang sedang dibuka. */
  aktif?: string;
  className?: string;
};

const KELAS_BUTIR =
  "flex min-h-14 cursor-pointer flex-col items-center justify-center gap-0.5 px-1 pt-2.5 pb-2 teks-tombol font-bold tracking-normal text-ink-body no-underline aria-[current=page]:text-primary";

export function NavBawah({ menu, ajakan, aktif, className }: Props) {
  const pathname = usePathname();
  const jalur = aktif ?? pathname;
  const terpilih = hrefAktif(
    NAV_BAWAH.map((b) => b.href),
    jalur,
  );
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const akar = document.documentElement;
    const amati = new ResizeObserver(() => {
      akar.style.setProperty("--tinggi-nav-bawah", `${el.offsetHeight}px`);
    });
    amati.observe(el);
    return () => {
      amati.disconnect();
      akar.style.removeProperty("--tinggi-nav-bawah");
    };
  }, []);

  return (
    // Pembungkus selebar layar menjadi container: NavBawah hilang mulai 48rem (768px pada
    // ukuran baca 100%), sama dengan batas tombol Menu di Header, dan ikut ukuran baca.
    <div className={cx("@container sticky bottom-0 z-40", className)}>
      <nav
        ref={ref}
        aria-label="Navigasi bawah"
        className="border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] @3xl:hidden"
      >
        <ul className="grid grid-cols-4">
          {NAV_BAWAH.map((b) => {
            const Ikon = IKON[b.ikon];
            return (
              <li key={b.href}>
                <NextLink
                  href={b.href as Route}
                  aria-current={b.href === terpilih ? "page" : undefined}
                  className={KELAS_BUTIR}
                >
                  <Ikon aria-hidden="true" className="size-6 shrink-0" />
                  {b.label}
                </NextLink>
              </li>
            );
          })}
          <li>
            <MenuNavigasi
              tautan={menu}
              ajakan={ajakan}
              aktif={jalur}
              pemicu={
                <button type="button" className={cx(KELAS_BUTIR, "w-full")}>
                  <Bars3Icon aria-hidden="true" className="size-6 shrink-0" />
                  Menu
                </button>
              }
            />
          </li>
        </ul>
      </nav>
    </div>
  );
}
