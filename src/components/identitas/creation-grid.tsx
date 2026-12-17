import { Children, isValidElement } from "react";

import { cx } from "@/lib/cx";

import type { ReactElement, ReactNode } from "react";

/**
 * Grid 7 hari ("Seminggu di Kosio", DESIGN-SYSTEM §4): enam kolom Minggu–Jumat dan kolom
 * ke-7 untuk Sabat. Kolom Sabat adalah ruang kudus dan **tidak berisi teks** (pedoman
 * identitas Advent; ARAH-VISUAL §11 butir 8). Teks di dalamnya ditolak: tidak dirender, dan
 * di mode pengembangan muncul peringatan. Acara Sabat ditaruh di bawah grid, bukan di kolom 7.
 *
 * Bila wadah lebih sempit dari 64rem (prototipe: < 1024px), kolom hari digeser horizontal dan
 * kolom Sabat disembunyikan, karena tujuh kolom tidak terbaca di lebar itu.
 */
type PropsGrid = {
  /** Tepat enam kolom hari, Minggu sampai Jumat, biasanya `KolomHari`. */
  children: ReactNode;
  /** Isi dekoratif kolom Sabat (mis. bidang cahaya). Tanpa teks. */
  sabat?: ReactNode;
  /** Nama daftar untuk pembaca layar, mis. "Jadwal Minggu sampai Jumat". */
  label: string;
  className?: string;
};

/** Benar bila simpul memuat teks yang akan dirender (string/angka tidak kosong). */
export function memuatTeks(simpul: ReactNode): boolean {
  let ada = false;
  Children.forEach(simpul, (anak) => {
    if (ada) return;
    if (typeof anak === "string") ada = anak.trim() !== "";
    else if (typeof anak === "number" || typeof anak === "bigint") ada = true;
    else if (isValidElement(anak)) {
      const props = (anak as ReactElement<{ children?: ReactNode }>).props;
      ada = memuatTeks(props.children);
    }
  });
  return ada;
}

export function CreationGrid({ children, sabat, label, className }: PropsGrid) {
  const hari = Children.toArray(children);
  let isiSabat = sabat;
  if (memuatTeks(sabat)) {
    if (process.env.NODE_ENV !== "production") {
      console.error(
        "CreationGrid: kolom Sabat tidak boleh berisi teks (pedoman identitas Advent). " +
          "Isinya tidak dirender. Taruh acara Sabat di bawah grid.",
      );
    }
    isiSabat = null;
  }
  if (process.env.NODE_ENV !== "production" && hari.length !== 6) {
    console.error(
      `CreationGrid: butuh tepat 6 kolom hari (Minggu–Jumat), menerima ${hari.length}.`,
    );
  }

  return (
    // Tata letak memakai container query dalam rem: tujuh kolom baru dipakai bila wadahnya
    // ≥ 64rem, sehingga pada ukuran baca 150% grid kembali ke mode geser, bukan memecah kata.
    <div className={cx("@container", className)}>
      {/* Wadah gulir harus bisa difokus agar bisa digulir dengan keyboard. */}
      <div
        role="region"
        aria-label={label}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- wadah gulir wajib bisa difokus (axe scrollable-region-focusable)
        tabIndex={0}
        // pt-1: ruang untuk kolom hari ini yang naik 4px, karena wadah gulir memotongnya.
        className="-mx-3 overflow-x-auto px-3 pt-1 pb-3 @5xl:mx-0 @5xl:overflow-visible @5xl:px-0 @5xl:pt-0"
      >
        <ol
          aria-label={label}
          className="flex snap-x snap-mandatory scroll-px-3 gap-3 @5xl:grid @5xl:snap-none @5xl:grid-cols-[repeat(7,minmax(0,1fr))] @5xl:gap-6 @7xl:gap-8"
        >
          {hari.map((h, i) => (
            <li key={i} className="flex w-[min(72vw,16rem)] shrink-0 snap-start @5xl:w-auto">
              {h}
            </li>
          ))}
          <li
            aria-hidden="true"
            data-kolom-sabat=""
            className="relative hidden overflow-hidden rounded-panel bg-surface-2 @5xl:block"
          >
            {isiSabat}
          </li>
        </ol>
      </div>
    </div>
  );
}

type PropsHari = {
  /** Nama hari, mis. "Minggu". */
  nama: string;
  /** Hari ini: bidang tombol dan naik 4px (gerak angkat Adventech). */
  aktif?: boolean;
  /** Daftar acara. Kosongkan untuk menampilkan `kosong`. */
  children?: ReactNode;
  kosong?: string;
};

/** Satu kolom hari (prototipe `.hari`): panel `rounded-lg` bergaris, judul Lato 900. */
export function KolomHari({
  nama,
  aktif = false,
  children,
  kosong = "Tidak ada acara",
}: PropsHari) {
  return (
    <div
      aria-current={aktif ? "date" : undefined}
      className={cx(
        "flex min-h-48 w-full flex-col gap-3 rounded-panel px-3.5 py-4 inset-ring-1",
        "transition-[translate,background-color,color] duration-(--dur-angkat) ease-angkat",
        aktif
          ? "translate-y-(--angkat) bg-tombol text-tombol-teks inset-ring-transparent"
          : "bg-bg text-ink-body inset-ring-line",
      )}
    >
      <h3 className={cx("text-lg leading-tight font-black", aktif ? "text-inherit" : "text-ink")}>
        {nama}
        {aktif ? (
          <>
            {" "}
            <span className="sr-only">(hari ini)</span>
          </>
        ) : null}
      </h3>
      {children ?? (
        <p className={cx("text-sm", aktif ? "text-inherit" : "text-ink-body")}>{kosong}</p>
      )}
    </div>
  );
}
