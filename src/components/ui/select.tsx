"use client";

import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import { Select as RadixSelect } from "radix-ui";

import { cx } from "@/lib/cx";

import { BingkaiMedan, KELAS_KONTROL, useIdMedan } from "./medan";

import type { PropsMedan } from "./medan";

/**
 * Pilihan tunggal di atas Radix Select. Daftar pilihan memakai pola menu Adventech
 * (`rounded-md`, bayangan menu + garis tipis, masuk 100ms, keluar 75ms). Radix menambahkan
 * `<select>` tersembunyi sehingga nilai ikut terkirim bersama form.
 */
export type PilihanSelect = { nilai: string; label: string; nonaktif?: boolean };

type PropsSelect = PropsMedan & {
  pilihan: PilihanSelect[];
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (nilai: string) => void;
  placeholder?: string;
  disabled?: boolean;
};

export function Select({
  label,
  deskripsi,
  galat,
  wajib,
  className,
  id,
  pilihan,
  placeholder = "Pilih…",
  ...props
}: PropsSelect) {
  const ids = useIdMedan(id, { deskripsi, galat });
  return (
    <BingkaiMedan
      label={label}
      deskripsi={deskripsi}
      galat={galat}
      wajib={wajib}
      ids={ids}
      className={className}
    >
      <RadixSelect.Root {...props} required={wajib}>
        <RadixSelect.Trigger
          id={ids.kontrol}
          aria-invalid={galat ? true : undefined}
          aria-describedby={ids.dijelaskanOleh}
          className={cx(
            KELAS_KONTROL,
            "flex items-center justify-between gap-2 text-left data-placeholder:text-ink-body",
          )}
        >
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon>
            <ChevronDownIcon aria-hidden="true" className="size-5 text-ink-body" />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content
            position="popper"
            sideOffset={4}
            className="z-50 max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) min-w-48 origin-(--radix-select-content-transform-origin) menu-gerak overflow-hidden rounded-menu bg-bg text-ink shadow-menu ring-1 ring-line"
          >
            <RadixSelect.Viewport className="p-1">
              {pilihan.map((p) => (
                <RadixSelect.Item
                  key={p.nilai}
                  value={p.nilai}
                  disabled={p.nonaktif}
                  className="relative flex min-h-[max(2.75rem,44px)] cursor-default items-center rounded-sampul py-2 pr-3 pl-9 text-base outline-none select-none data-disabled:text-ink-body data-highlighted:bg-surface-2"
                >
                  <RadixSelect.ItemIndicator className="absolute left-2 inline-flex">
                    <CheckIcon aria-hidden="true" className="size-5 text-primary" />
                  </RadixSelect.ItemIndicator>
                  <RadixSelect.ItemText>{p.label}</RadixSelect.ItemText>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </BingkaiMedan>
  );
}
