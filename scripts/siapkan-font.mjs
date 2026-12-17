// Menyiapkan font Lato + PT Serif (SIL OFL) dari paket Fontsource:
// 1. menyalin woff2 subset latin + latin-ext ke public/fonts/<versi>/ (URL stabil, cache immutable),
// 2. menghitung metrik fallback (algoritma next/font) agar CLS ≈ 0,
// 3. menulis src/styles/fonts.css dan src/lib/font/preload.ts.
// Jalankan ulang setelah memperbarui @fontsource/*: `npm run font:siapkan`.
// Sumber aturan: docs/02-desain/DESIGN-SYSTEM.md §3.1.
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const akar = join(import.meta.dirname, "..");

const fontkitMod = require("next/dist/compiled/@next/font/dist/fontkit").default;

const bukaFont = fontkitMod.default || fontkitMod;

// Font sistem pengganti per kategori dan berat. Lebar rata-rata (satuan em × unitsPerEm) diukur
// dengan algoritma next/font (calcAverageWidth) dari berkas Windows: nilai 400 sama dengan
// konstanta next/font, nilai 700 dari arialbd.ttf dan timesbd.ttf. Liberation Sans/Serif
// (Linux) bermetrik sama dengan Arial/Times, jadi override yang sama berlaku untuknya.
const FALLBACK = {
  "sans-serif": [
    {
      berat: 400,
      nama: "Arial",
      lokal: ["Arial", "ArialMT", "Liberation Sans", "LiberationSans"],
      lebarRata: 934.5116279069767,
    },
    {
      berat: 700,
      nama: "Arial Bold",
      lokal: ["Arial Bold", "Arial-BoldMT", "Liberation Sans Bold", "LiberationSans-Bold"],
      lebarRata: 1011.046511627907,
    },
  ],
  serif: [
    {
      berat: 400,
      nama: "Times New Roman",
      lokal: ["Times New Roman", "TimesNewRomanPSMT", "Liberation Serif", "LiberationSerif"],
      lebarRata: 854.3953488372093,
    },
    {
      berat: 700,
      nama: "Times New Roman Bold",
      lokal: [
        "Times New Roman Bold",
        "TimesNewRomanPS-BoldMT",
        "Liberation Serif Bold",
        "LiberationSerif-Bold",
      ],
      lebarRata: 907.5581395348837,
    },
  ],
};
const UPM_FALLBACK = 2048;

// Algoritma next/font getFallbackMetricsFromFontFile, dengan lebar fallback per berat.
function metrikFallback(font, wajah) {
  const huruf = "aaabcdeeeefghiijklmnnoopqrrssttuvwxyz      ";
  const lebar = font.glyphsForString(huruf).map((g) => g.advanceWidth);
  const rata = lebar.reduce((a, b) => a + b, 0) / lebar.length;
  const sizeAdjust = rata / font.unitsPerEm / (wajah.lebarRata / UPM_FALLBACK);
  const persen = (v) => `${Math.abs(v * 100).toFixed(2)}%`;
  return {
    ascentOverride: persen(font.ascent / (font.unitsPerEm * sizeAdjust)),
    descentOverride: persen(font.descent / (font.unitsPerEm * sizeAdjust)),
    lineGapOverride: persen(font.lineGap / (font.unitsPerEm * sizeAdjust)),
    sizeAdjust: persen(sizeAdjust),
  };
}

const KELUARGA = [
  {
    nama: "Lato",
    paket: "@fontsource/lato",
    id: "lato",
    kategori: "sans-serif",
    gaya: [
      [300, "normal"],
      [400, "normal"],
      [400, "italic"],
      [700, "normal"],
      [900, "normal"],
    ],
  },
  {
    nama: "PT Serif",
    paket: "@fontsource/pt-serif",
    id: "pt-serif",
    kategori: "serif",
    gaya: [
      [400, "normal"],
      [400, "italic"],
      [700, "normal"],
    ],
  },
];
const SUBSET = ["latin", "latin-ext"];
// DESIGN-SYSTEM §3.1: preload maksimal dua berkas, Lato 400 dan Lato 900.
const PRELOAD = [
  ["lato", "latin", 400, "normal"],
  ["lato", "latin", 900, "normal"],
];

const folderPaket = (paket) => dirname(require.resolve(`${paket}/package.json`));
const versi = JSON.parse(
  readFileSync(join(folderPaket("@fontsource/lato"), "package.json")),
).version;
const folderPublik = join(akar, "public", "fonts", `v${versi}`);
const urlDasar = `/fonts/v${versi}`;

rmSync(join(akar, "public", "fonts"), { recursive: true, force: true });
mkdirSync(folderPublik, { recursive: true });

const blok = [];
for (const k of KELUARGA) {
  const folder = folderPaket(k.paket);
  const unicode = JSON.parse(readFileSync(join(folder, "unicode.json"), "utf8"));
  copyFileSync(join(folder, "LICENSE"), join(folderPublik, `${k.id}-OFL.txt`));

  for (const subset of SUBSET) {
    for (const [berat, gaya] of k.gaya) {
      const berkas = `${k.id}-${subset}-${berat}-${gaya}.woff2`;
      copyFileSync(join(folder, "files", berkas), join(folderPublik, berkas));
      blok.push(
        `/* ${k.nama} ${berat} ${gaya}, ${subset} */
@font-face {
  font-family: "${k.nama}";
  font-style: ${gaya};
  font-weight: ${berat};
  font-display: swap;
  src: url("${urlDasar}/${berkas}") format("woff2");
  unicode-range: ${unicode[subset]};
}`,
      );
    }
  }

  // Fallback bermetrik (seperti adjustFontFallback next/font): satu wajah untuk berat biasa
  // (dari berkas 400) dan satu untuk tebal (dari berkas 700). Tanpa wajah tebal, teks tebal
  // memakai Arial/Times biasa yang ditebalkan sintetis dan lebarnya meleset ±5% dari Lato
  // 700, sehingga tautan header bergeser saat font dimuat (CLS).
  for (const wajah of FALLBACK[k.kategori]) {
    const contoh = bukaFont(
      readFileSync(join(folder, "files", `${k.id}-latin-${wajah.berat}-normal.woff2`)),
    );
    const m = metrikFallback(contoh, wajah);
    blok.push(
      `/* Fallback ${k.nama} ${wajah.berat}: ${wajah.nama} disesuaikan ke metrik ${k.nama} ${wajah.berat} */
@font-face {
  font-family: "${k.nama} Fallback";
  font-weight: ${wajah.berat};
  src: ${wajah.lokal.map((n) => `local("${n}")`).join(", ")};
  ascent-override: ${m.ascentOverride};
  descent-override: ${m.descentOverride};
  line-gap-override: ${m.lineGapOverride};
  size-adjust: ${m.sizeAdjust};
}`,
    );
  }
}

writeFileSync(
  join(akar, "src", "styles", "fonts.css"),
  `/*
 * BERKAS HASIL SKRIP: jangan diubah manual. Jalankan \`npm run font:siapkan\`.
 * Lato dan PT Serif dari Fontsource v${versi}, lisensi SIL OFL 1.1 (public/fonts/v${versi}/*-OFL.txt).
 * Subset latin + latin-ext lewat unicode-range (DESIGN-SYSTEM §3.1).
 */

${blok.join("\n\n")}
`,
);

const daftarPreload = PRELOAD.map(
  ([id, subset, berat, gaya]) => `  "${urlDasar}/${id}-${subset}-${berat}-${gaya}.woff2",`,
);
mkdirSync(join(akar, "src", "lib", "font"), { recursive: true });
writeFileSync(
  join(akar, "src", "lib", "font", "preload.ts"),
  `// BERKAS HASIL SKRIP: jangan diubah manual. Jalankan \`npm run font:siapkan\`.
// Preload maksimal dua berkas: Lato 400 dan Lato 900 (DESIGN-SYSTEM §3.1).
export const FONT_PRELOAD = [
${daftarPreload.join("\n")}
] as const;
`,
);

console.log(`Font v${versi} disiapkan di public/fonts/v${versi}/ (${blok.length} @font-face).`);
