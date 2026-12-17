import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import type { Page } from "@playwright/test";

// Tata letak publik (KOS-007) di halaman contoh /katalog/tata-letak: header transparan →
// solid, tautan lewati, NavBawah HP, menu, Band, dan Footer.

const HALAMAN = "/katalog/tata-letak";

async function siapkan(page: Page, tema = "terang") {
  await page.goto(HALAMAN);
  await page.evaluate((t) => {
    document.documentElement.setAttribute("data-gerak", "kurang");
    document.documentElement.setAttribute("data-tema", t);
  }, tema);
}

for (const tema of ["terang", "sepia", "gelap"] as const) {
  test(`tata letak tanpa pelanggaran axe di atas dan setelah digulir (tema ${tema})`, async ({
    page,
  }) => {
    await siapkan(page, tema);
    const periksa = async () => {
      const hasil = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
        .analyze();
      const berat = hasil.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      );
      expect(berat, JSON.stringify(berat, null, 2)).toEqual([]);
    };
    await periksa();
    await page.mouse.wheel(0, 600);
    await expect(page.locator("header[data-header]")).toHaveAttribute("data-solid", "");
    await periksa();
  });
}

test("header transparan di atas langit lalu solid bergaris setelah 24px gulir", async ({
  page,
}) => {
  await siapkan(page);
  const header = page.locator("header[data-header]");
  const gaya = () =>
    header.evaluate((h) => {
      const g = getComputedStyle(h);
      return { latar: g.backgroundColor, garis: g.borderBottomColor, posisi: g.position };
    });

  await expect(header).not.toHaveAttribute("data-solid");
  const atas = await gaya();
  expect(atas.latar).toBe("rgba(0, 0, 0, 0)");
  expect(atas.garis).toBe("rgba(0, 0, 0, 0)");
  expect(atas.posisi).toBe("fixed");

  await page.evaluate(() => window.scrollTo(0, 200));
  await expect(header).toHaveAttribute("data-solid", "");
  const bawah = await gaya();
  expect(bawah.latar).toBe("rgb(255, 255, 255)");
  expect(bawah.garis).toBe("rgb(232, 233, 235)");
  // Header tetap di atas layar saat digulir.
  expect((await header.boundingBox())!.y).toBe(0);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).not.toHaveAttribute("data-solid");
});

test("tanpa JS header transparan tampil solid", async ({ browser }) => {
  const konteks = await browser.newContext({ javaScriptEnabled: false });
  const page = await konteks.newPage();
  await page.goto(HALAMAN);

  const latar = await page
    .locator("header[data-header]")
    .evaluate((h) => getComputedStyle(h).backgroundColor);
  expect(latar).toBe("rgb(255, 255, 255)");
  await konteks.close();
});

test("tab pertama memunculkan tautan lewati, Enter memindahkan fokus ke isi utama", async ({
  page,
}) => {
  await siapkan(page);
  const lewati = page.getByRole("link", { name: "Lewati ke isi utama" });
  await expect(lewati).not.toBeInViewport();

  await page.keyboard.press("Tab");
  await expect(lewati).toBeFocused();
  await expect(lewati).toBeInViewport();

  await page.keyboard.press("Enter");
  await expect(page.locator("main#utama")).toBeFocused();
});

test("NavBawah: menempel di bawah layar HP, tersembunyi di desktop", async ({ page }, info) => {
  await siapkan(page);
  const nav = page.getByRole("navigation", { name: "Navigasi bawah" });

  if (!info.project.name.startsWith("hp")) {
    await expect(nav).toBeHidden();
    return;
  }
  await expect(nav).toBeVisible();
  await expect(nav.getByRole("link", { name: "Beranda" })).toHaveAttribute("aria-current", "page");
  for (const y of [0, 900]) {
    await page.evaluate((n) => window.scrollTo(0, n), y);
    const kotak = (await nav.boundingBox())!;
    expect(Math.round(kotak.y + kotak.height)).toBe(800);
  }
  // Butir setinggi ≥ 56px (prototipe) dan selebar seperempat layar.
  for (const butir of await nav.locator("li > *").all()) {
    const k = (await butir.boundingBox())!;
    expect(k.height).toBeGreaterThanOrEqual(56);
    expect(Math.round(k.width)).toBe(90);
  }

  // Ujung halaman tidak tertutup NavBawah.
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const portal = (await page.getByRole("link", { name: "Portal pengurus" }).boundingBox())!;
  const atasNav = (await nav.boundingBox())!.y;
  expect(portal.y + portal.height).toBeLessThanOrEqual(atasNav);
});

test("Menu di NavBawah membuka sheet navigasi yang bisa ditutup dengan Esc", async ({
  page,
}, info) => {
  test.skip(!info.project.name.startsWith("hp"), "NavBawah hanya di HP");
  await siapkan(page);
  const pemicu = page
    .getByRole("navigation", { name: "Navigasi bawah" })
    .getByRole("button", { name: "Menu" });
  const sheet = page.getByRole("dialog", { name: "Menu" });
  await expect(async () => {
    await pemicu.click();
    await expect(sheet).toBeVisible({ timeout: 500 });
  }).toPass();

  await expect(sheet.getByRole("link", { name: "Kepercayaan" })).toBeVisible();
  await expect(sheet.getByRole("link", { name: "Rencanakan kunjungan" })).toBeVisible();
  const hasil = await new AxeBuilder({ page }).include("[role=dialog]").analyze();
  expect(hasil.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(pemicu).toBeFocused();
});

test("tablet 800px: tombol Menu di header menggantikan tautan", async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 900 });
  await siapkan(page);
  const header = page.locator("header[data-header]");

  await expect(header.getByRole("navigation", { name: "Utama" })).toBeHidden();
  await expect(header.getByRole("button", { name: "Menu" })).toBeVisible();
  await expect(header.getByRole("link", { name: "Rencanakan kunjungan" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Navigasi bawah" })).toBeHidden();
});

test("desktop: grup Ibadah membuka menu tautan dengan keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await siapkan(page);
  // Header selebar layar (90rem): navigasi dan tombol ajakan tampil bersama.
  await expect(
    page.locator("header[data-header]").getByRole("link", { name: "Rencanakan kunjungan" }),
  ).toBeVisible();
  const pemicu = page
    .getByRole("navigation", { name: "Utama" })
    .getByRole("button", { name: "Ibadah" });
  await pemicu.focus();
  await page.keyboard.press("Enter");

  const menu = page.getByRole("menu", { name: "Ibadah" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: "Matahari terbenam" })).toHaveAttribute(
    "href",
    "/ibadah/matahari-terbenam",
  );
  await page.keyboard.press("Escape");
  await expect(pemicu).toBeFocused();
});

test("band aksen: tautan dan tombol putih, cincin fokus putih", async ({ page }) => {
  await siapkan(page);
  const band = page.locator("[data-bidang=aksen-800]");
  const warna = await band.evaluate((b) => {
    const tombol = b.querySelector("a.rounded-full")!;
    (tombol as HTMLElement).focus();
    return {
      latar: getComputedStyle(b).backgroundColor,
      tombol: getComputedStyle(tombol).backgroundColor,
      fokus: getComputedStyle(tombol).outlineColor,
    };
  });
  expect(warna).toEqual({
    latar: "rgb(0, 80, 107)",
    tombol: "rgb(255, 255, 255)",
    fokus: "rgb(255, 255, 255)",
  });
  const footer = await page
    .getByRole("contentinfo")
    .evaluate((f) => getComputedStyle(f).backgroundColor);
  expect(footer).toBe("rgb(0, 45, 71)");
});

test("ukuran baca 150% di 360px tanpa geser horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await siapkan(page);
  await page.evaluate(() => document.documentElement.setAttribute("data-baca", "150"));

  const lebar = await page.evaluate(() => ({
    gulir: document.documentElement.scrollWidth,
    layar: document.documentElement.clientWidth,
  }));
  expect(lebar.gulir).toBeLessThanOrEqual(lebar.layar);
  const nav = (await page.getByRole("navigation", { name: "Navigasi bawah" }).boundingBox())!;
  expect(Math.round(nav.y + nav.height)).toBe(800);
});

test("desktop 1440px pada ukuran baca 150%: header memakai tombol Menu dan tidak melebar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await siapkan(page);
  await page.evaluate(() => document.documentElement.setAttribute("data-baca", "150"));
  const header = page.locator("header[data-header]");

  await expect(header.getByRole("navigation", { name: "Utama" })).toBeHidden();
  await expect(header.getByRole("button", { name: "Menu" })).toBeVisible();
  // NavBawah tetap tersembunyi: 1440px = 60rem pada 150%, di atas batas 48rem.
  await expect(page.getByRole("navigation", { name: "Navigasi bawah" })).toBeHidden();
  const lebar = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(lebar).toBeLessThanOrEqual(1440);
});
