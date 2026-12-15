import { expect, test } from "@playwright/test";

// KOS-004: font self-host, fallback bermetrik, CLS font = 0 (DESIGN-SYSTEM §3.1).

test("judul memakai Lato dan bacaan memakai PT Serif", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const hasil = await page.evaluate(async () => {
    await document.fonts.load("900 1rem Lato");
    await document.fonts.load("400 1rem 'PT Serif'");
    return {
      keluargaJudul: getComputedStyle(document.querySelector("h1")!).fontFamily,
      lato900: document.fonts.check("900 1rem Lato"),
      ptSerif: document.fonts.check("400 1rem 'PT Serif'"),
    };
  });
  expect(hasil.keluargaJudul.startsWith("Lato")).toBe(true);
  expect(hasil.lato900).toBe(true);
  expect(hasil.ptSerif).toBe(true);
});

test("preload hanya Lato 400 dan Lato 900", async ({ request }) => {
  const respons = await request.get("/");
  const link = respons.headers()["link"] ?? "";
  const html = await respons.text();
  const font = [
    ...link.matchAll(/<([^>]+\.woff2)>; rel=preload/g),
    ...html.matchAll(/<link[^>]+rel="preload"[^>]+href="([^"]+\.woff2)"/g),
  ].map((m) => m[1]);

  expect(new Set(font)).toEqual(
    new Set([
      "/fonts/v5.3.1/lato-latin-400-normal.woff2",
      "/fonts/v5.3.1/lato-latin-900-normal.woff2",
    ]),
  );
});

test("berkas font di-cache immutable", async ({ request }) => {
  const respons = await request.get("/fonts/v5.3.1/lato-latin-400-normal.woff2");

  expect(respons.status()).toBe(200);
  expect(respons.headers()["cache-control"]).toContain("immutable");
});

test("pergantian font tidak menggeser tata letak (CLS = 0)", async ({ page }) => {
  // Perlambat font agar fallback tampil dulu, lalu diganti Lato.
  await page.route("**/fonts/**", async (route) => {
    await new Promise((selesai) => setTimeout(selesai, 400));
    await route.continue();
  });
  await page.addInitScript(() => {
    (window as unknown as { __cls: number }).__cls = 0;
    new PerformanceObserver((daftar) => {
      for (const e of daftar.getEntries() as unknown as {
        value: number;
        hadRecentInput: boolean;
      }[]) {
        if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });

  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
  expect(cls).toBeLessThanOrEqual(0.001);
});

test("ukuran baca 150% tanpa geser horizontal", async ({ page }) => {
  // Skrip pra-paint Opsi Baca baru ada di KOS-113; di sini atribut dipasang setelah muat.
  await page.goto("/");
  await page.evaluate(() => document.documentElement.setAttribute("data-baca", "150"));

  const ukuran = await page.evaluate(() => ({
    rem: parseFloat(getComputedStyle(document.documentElement).fontSize),
    gulir: document.documentElement.scrollWidth,
    layar: document.documentElement.clientWidth,
  }));
  expect(ukuran.rem).toBe(24);
  expect(ukuran.gulir).toBeLessThanOrEqual(ukuran.layar);
});
