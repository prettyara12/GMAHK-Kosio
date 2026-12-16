import { cx } from "@/lib/cx";

/**
 * Kredit ala `ResourceCredits` Adventech (DESIGN-SYSTEM §5.1): nama tebal, peran abu di
 * bawahnya. Rata kanan di samping sampul (desktop), rata kiri di bawah sampul (HP).
 * Daftar definisi: pembaca layar membaca peran lalu nama, tampilan menaruh nama di atas.
 */
export type OrangKredit = { nama: string; peran: string };

type PropsKredit = {
  orang: OrangKredit[];
  className?: string;
};

export function Kredit({ orang, className }: PropsKredit) {
  return (
    <dl className={cx("flex flex-col gap-3 lg:text-right", className)}>
      {orang.map((o) => (
        <div key={`${o.peran}-${o.nama}`} className="flex flex-col-reverse">
          <dt className="text-sm text-ink-body">{o.peran}</dt>
          <dd className="font-bold text-ink">{o.nama}</dd>
        </div>
      ))}
    </dl>
  );
}
