import { expect, test, type Page } from "@playwright/test";

// Uji kontras otomatis semua pasangan token (KOS-004, docs/05-kualitas §3):
// nilai dibaca dari CSS yang benar-benar diterapkan browser di setiap tema.

type Pasangan = { depan: string; latar: string; min: number };

const TEKS = 4.5; // WCAG AA teks normal
const NONTEKS = 3; // WCAG AA komponen/ikon/teks besar

const PASANGAN_TEMA: Pasangan[] = [
  { depan: "ink", latar: "bg", min: TEKS },
  { depan: "ink", latar: "surface-2", min: TEKS },
  { depan: "ink-strong", latar: "bg", min: TEKS },
  { depan: "ink-body", latar: "bg", min: TEKS },
  { depan: "ink-body", latar: "bg-soft", min: TEKS },
  { depan: "ink-body", latar: "surface-2", min: TEKS },
  { depan: "primary", latar: "bg", min: TEKS },
  { depan: "primary", latar: "bg-soft", min: TEKS },
  { depan: "primary", latar: "surface-2", min: TEKS },
  { depan: "tombol-teks", latar: "tombol", min: TEKS },
  { depan: "tombol-teks", latar: "tombol-hover", min: TEKS },
  { depan: "danger", latar: "bg", min: TEKS },
  { depan: "success", latar: "bg", min: TEKS },
  { depan: "ink-faint", latar: "bg", min: NONTEKS },
  { depan: "line-strong", latar: "bg", min: NONTEKS },
  { depan: "fokus", latar: "bg", min: NONTEKS },
];

// Bidang warna tetap (tidak berganti tema), DESIGN-SYSTEM §2.1 dan Arah Visual §4.2.
const PASANGAN_TETAP: Pasangan[] = [
  { depan: "white", latar: "biru", min: TEKS },
  { depan: "white", latar: "biru-hover", min: TEKS },
  { depan: "white", latar: "aksen-1000", min: TEKS },
  { depan: "white", latar: "aksen-900", min: TEKS },
  { depan: "white", latar: "aksen-800", min: TEKS },
  { depan: "aksen-800", latar: "aksen-50", min: TEKS },
  { depan: "biru", latar: "aksen-50", min: TEKS },
  { depan: "aksen-50", latar: "aksen-800", min: TEKS },
  { depan: "abu-5", latar: "hijau", min: TEKS },
  { depan: "abu-5", latar: "merah", min: TEKS },
  { depan: "abu-5", latar: "aksen-600", min: TEKS },
  { depan: "abu-5", latar: "aksen-50", min: TEKS },
  { depan: "abu-5", latar: "sepia", min: TEKS },
  { depan: "abu-3", latar: "abu-1", min: TEKS },
];

async function ukurKontras(page: Page, daftar: Pasangan[]) {
  return page.evaluate((pasangan) => {
    const kanvas = document.createElement("canvas").getContext("2d");
    if (!kanvas) throw new Error("Canvas tidak tersedia");

    const rgb = (token: string): [number, number, number, number] => {
      const el = document.createElement("span");
      el.style.color = `var(--color-${token})`;
      document.body.append(el);
      const warna = getComputedStyle(el).color;
      el.remove();
      kanvas.clearRect(0, 0, 1, 1);
      kanvas.fillStyle = warna;
      kanvas.fillRect(0, 0, 1, 1);
      const [r = 0, g = 0, b = 0, a = 0] = kanvas.getImageData(0, 0, 1, 1).data;
      return [r, g, b, a];
    };
    const luminans = ([r, g, b]: number[]) => {
      const kanal = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * kanal(r ?? 0) + 0.7152 * kanal(g ?? 0) + 0.0722 * kanal(b ?? 0);
    };

    return pasangan.map(({ depan, latar, min }) => {
      const d = rgb(depan);
      const l = rgb(latar);
      const [l1, l2] = [luminans(d), luminans(l)].sort((x, y) => y - x) as [number, number];
      const rasio = Math.round(((l1 + 0.05) / (l2 + 0.05)) * 100) / 100;
      return { pasangan: `${depan} di ${latar}`, rasio, min, buram: d[3] === 255 && l[3] === 255 };
    });
  }, daftar);
}

for (const tema of ["terang", "sepia", "gelap"] as const) {
  test(`kontras token tema ${tema} lulus WCAG AA`, async ({ page }) => {
    await page.goto("/");
    if (tema !== "terang") {
      await page.evaluate((t) => document.documentElement.setAttribute("data-tema", t), tema);
    } else {
      await page.evaluate(() => document.documentElement.setAttribute("data-tema", "terang"));
    }

    const hasil = await ukurKontras(page, PASANGAN_TEMA);
    for (const h of hasil) expect(h.buram, `${h.pasangan} harus warna buram`).toBe(true);
    const gagal = hasil.filter((h) => h.rasio < h.min);
    expect(gagal, JSON.stringify(gagal, null, 2)).toEqual([]);
  });
}

test("kontras bidang warna tetap lulus WCAG AA", async ({ page }) => {
  await page.goto("/");

  const hasil = await ukurKontras(page, PASANGAN_TETAP);
  const gagal = hasil.filter((h) => h.rasio < h.min);
  expect(gagal, JSON.stringify(gagal, null, 2)).toEqual([]);
});

test("tema Otomatis mengikuti preferensi gelap sistem", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");

  const latar = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(latar).toBe("rgb(0, 0, 0)");
});
