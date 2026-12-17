import { cx } from "@/lib/cx";

import { BingkaiMedan, KELAS_KONTROL, useIdMedan } from "./medan";

import type { PropsMedan } from "./medan";
import type { ComponentProps } from "react";

type PropsInput = PropsMedan & Omit<ComponentProps<"input">, "className" | "required">;

/** Kotak isian satu baris. Huruf 18px agar Safari iOS tidak memperbesar layar saat fokus. */
export function Input({
  label,
  deskripsi,
  galat,
  wajib,
  className,
  id,
  type = "text",
  ...props
}: PropsInput) {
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
      <input
        {...props}
        id={ids.kontrol}
        type={type}
        required={wajib}
        aria-invalid={galat ? true : undefined}
        aria-describedby={ids.dijelaskanOleh}
        className={KELAS_KONTROL}
      />
    </BingkaiMedan>
  );
}

type PropsTextarea = PropsMedan & Omit<ComponentProps<"textarea">, "className" | "required">;

/** Kotak isian beberapa baris, bisa diperbesar ke bawah. */
export function Textarea({
  label,
  deskripsi,
  galat,
  wajib,
  className,
  id,
  rows = 4,
  ...props
}: PropsTextarea) {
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
      <textarea
        {...props}
        id={ids.kontrol}
        rows={rows}
        required={wajib}
        aria-invalid={galat ? true : undefined}
        aria-describedby={ids.dijelaskanOleh}
        className={cx(KELAS_KONTROL, "resize-y")}
      />
    </BingkaiMedan>
  );
}
