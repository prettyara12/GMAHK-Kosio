import { ExclamationCircleIcon } from "@heroicons/react/20/solid";
import { Label } from "radix-ui";
import { useId } from "react";

import { cx } from "@/lib/cx";

import type { ReactNode } from "react";

/**
 * Kerangka medan form (DESIGN-SYSTEM §5.1): label selalu terlihat (bukan placeholder),
 * keterangan opsional, dan pesan galat `danger` di bawah kontrol yang diumumkan lewat
 * `aria-live`. Dipakai Input, Textarea, Select, dan Checkbox.
 */
export type PropsMedan = {
  label: ReactNode;
  /** Keterangan di bawah label, dibacakan bersama kontrol. */
  deskripsi?: ReactNode;
  /** Pesan galat: jelaskan apa yang terjadi dan apa yang bisa dilakukan. */
  galat?: string;
  wajib?: boolean;
  className?: string;
};

export type IdMedan = {
  kontrol: string;
  deskripsi: string;
  galat: string;
  /** Nilai `aria-describedby` untuk kontrol. */
  dijelaskanOleh: string | undefined;
};

export function useIdMedan(
  id: string | undefined,
  { deskripsi, galat }: Pick<PropsMedan, "deskripsi" | "galat">,
): IdMedan {
  const dasar = useId();
  const kontrol = id ?? `medan-${dasar}`;
  const ids = { kontrol, deskripsi: `${kontrol}-deskripsi`, galat: `${kontrol}-galat` };
  const dijelaskanOleh =
    [deskripsi ? ids.deskripsi : null, galat ? ids.galat : null].filter(Boolean).join(" ") ||
    undefined;
  return { ...ids, dijelaskanOleh };
}

/** Kelas bersama untuk kontrol berbentuk kotak isian (Input, Textarea, pemicu Select). */
export const KELAS_KONTROL = cx(
  "block w-full min-h-[max(2.75rem,44px)] rounded-menu bg-bg px-3 py-2 text-base text-ink",
  "inset-ring-1 inset-ring-line-strong transition-shadow duration-(--dur-hover) hover:inset-ring-ink-body",
  "placeholder:text-ink-body",
  "disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-ink-body disabled:hover:inset-ring-line-strong",
  "aria-invalid:inset-ring-2 aria-invalid:inset-ring-danger",
);

type PropsBingkaiMedan = PropsMedan & {
  ids: IdMedan;
  /** Checkbox meletakkan label di samping kotak, bukan di atas. */
  tataLetak?: "atas" | "samping";
  children: ReactNode;
};

export function BingkaiMedan({
  label,
  deskripsi,
  galat,
  wajib,
  ids,
  tataLetak = "atas",
  className,
  children,
}: PropsBingkaiMedan) {
  const labelEl = (
    <Label.Root htmlFor={ids.kontrol} className="font-bold text-ink">
      {label}
      {wajib ? (
        <>
          {" "}
          <span className="font-normal text-ink-body">(wajib)</span>
        </>
      ) : null}
    </Label.Root>
  );

  return (
    <div className={cx("flex flex-col gap-1.5", className)}>
      {tataLetak === "atas" ? (
        <>
          {labelEl}
          {deskripsi ? (
            <p id={ids.deskripsi} className="text-sm text-ink-body">
              {deskripsi}
            </p>
          ) : null}
          {children}
        </>
      ) : (
        <div className="flex min-h-[max(2.75rem,44px)] items-start gap-3 py-2.5">
          {children}
          <div className="flex flex-col gap-0.5">
            {labelEl}
            {deskripsi ? (
              <p id={ids.deskripsi} className="text-sm text-ink-body">
                {deskripsi}
              </p>
            ) : null}
          </div>
        </div>
      )}
      {/* Selalu ada di DOM agar perubahan isinya diumumkan pembaca layar. */}
      <p id={ids.galat} aria-live="polite" className="text-sm text-danger empty:hidden">
        {galat ? (
          <>
            <ExclamationCircleIcon
              aria-hidden="true"
              className="mr-1 inline size-5 align-[-0.25em]"
            />
            {galat}
          </>
        ) : null}
      </p>
    </div>
  );
}
