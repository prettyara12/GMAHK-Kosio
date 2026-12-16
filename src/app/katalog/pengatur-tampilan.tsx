"use client";

import { useState } from "react";

/**
 * Pengatur tema dan ukuran baca untuk katalog komponen (hanya pengembangan).
 * Opsi Baca sungguhan untuk pengunjung dibuat di KOS-113.
 */
const TEMA = [
  ["otomatis", "Otomatis"],
  ["terang", "Terang"],
  ["sepia", "Sepia"],
  ["gelap", "Gelap"],
] as const;
const UKURAN = ["90", "100", "112", "125", "150"] as const;

export function PengaturTampilan() {
  const [tema, setTema] = useState<string>("otomatis");
  const [ukuran, setUkuran] = useState<string>("100");

  const gantiTema = (nilai: string) => {
    setTema(nilai);
    document.documentElement.setAttribute("data-tema", nilai);
  };
  const gantiUkuran = (nilai: string) => {
    setUkuran(nilai);
    if (nilai === "100") document.documentElement.removeAttribute("data-baca");
    else document.documentElement.setAttribute("data-baca", nilai);
  };

  return (
    <div className="flex flex-wrap gap-4 border-b border-line pb-4">
      <label className="flex items-center gap-2 text-sm">
        Tema
        <select
          value={tema}
          onChange={(e) => gantiTema(e.target.value)}
          className="min-h-11 rounded-menu border border-line-strong bg-bg px-2 text-ink"
        >
          {TEMA.map(([nilai, label]) => (
            <option key={nilai} value={nilai}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-2 text-sm">
        Ukuran baca
        <select
          value={ukuran}
          onChange={(e) => gantiUkuran(e.target.value)}
          className="min-h-11 rounded-menu border border-line-strong bg-bg px-2 text-ink"
        >
          {UKURAN.map((nilai) => (
            <option key={nilai} value={nilai}>
              {nilai === "112" ? "112,5" : nilai}%
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
