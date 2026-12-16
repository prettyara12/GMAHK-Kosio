"use client";

import { CheckIcon, MinusIcon } from "@heroicons/react/20/solid";
import { Checkbox as RadixCheckbox } from "radix-ui";

import { BingkaiMedan, useIdMedan } from "./medan";

import type { PropsMedan } from "./medan";

/**
 * Kotak centang di atas Radix Checkbox. Label di samping kotak dan ikut bisa diklik, sehingga
 * target sentuhnya setinggi 44px walau kotaknya 24px. Mendukung keadaan sebagian
 * (`"indeterminate"`).
 */
type Tercentang = boolean | "indeterminate";

type PropsCheckbox = PropsMedan & {
  id?: string;
  name?: string;
  value?: string;
  checked?: Tercentang;
  defaultChecked?: Tercentang;
  onCheckedChange?: (tercentang: Tercentang) => void;
  disabled?: boolean;
};

export function Checkbox({
  label,
  deskripsi,
  galat,
  wajib,
  className,
  id,
  ...props
}: PropsCheckbox) {
  const ids = useIdMedan(id, { deskripsi, galat });
  return (
    <BingkaiMedan
      label={label}
      deskripsi={deskripsi}
      galat={galat}
      wajib={wajib}
      ids={ids}
      tataLetak="samping"
      className={className}
    >
      <RadixCheckbox.Root
        {...props}
        id={ids.kontrol}
        required={wajib}
        aria-invalid={galat ? true : undefined}
        aria-describedby={ids.dijelaskanOleh}
        className="group grid size-6 shrink-0 place-items-center rounded-sampul bg-bg text-tombol-teks inset-ring-2 inset-ring-line-strong transition-colors duration-(--dur-hover) hover:inset-ring-ink-body disabled:cursor-not-allowed disabled:bg-surface-2 aria-invalid:inset-ring-danger data-[state=checked]:bg-tombol data-[state=checked]:inset-ring-tombol data-[state=indeterminate]:bg-tombol data-[state=indeterminate]:inset-ring-tombol"
      >
        <RadixCheckbox.Indicator>
          <CheckIcon
            aria-hidden="true"
            className="size-5 group-data-[state=indeterminate]:hidden"
          />
          <MinusIcon
            aria-hidden="true"
            className="hidden size-5 group-data-[state=indeterminate]:block"
          />
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
    </BingkaiMedan>
  );
}
