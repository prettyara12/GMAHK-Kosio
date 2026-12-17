import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Katalog komponen (KOS-005): aksesibilitas di tiga tema, target sentuh,
// fokus terlihat, dan ukuran baca 150% tanpa geser horizontal.

for (const tema of ["terang", "sepia", "gelap"] as const) {
  test(`katalog tanpa pelanggaran axe serious/critical (tema ${tema})`, async ({ page }) => {
    await page.goto("/katalog");
    // Matikan transisi dulu: tanpa ini axe bisa menilai warna di tengah transisi
    // latar 500ms (misalnya #3b3b3b saat berpindah dari putih ke hitam).
    await page.evaluate((t) => {
      document.documentElement.setAttribute("data-gerak", "kurang");
      document.documentElement.setAttribute("data-tema", t);
    }, tema);

    const hasil = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    const berat = hasil.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(berat, JSON.stringify(berat, null, 2)).toEqual([]);
  });
}

test("semua tombol dan tautan-tombol setinggi minimal 44px", async ({ page }) => {
  await page.goto("/katalog");

  const tinggi = await page
    .locator(
      "main button:not([role=checkbox]), main a.rounded-full, main a[href]:has(svg.size-4), main a.bg-surface-2",
    )
    .evaluateAll((el) => el.map((e) => Math.round(e.getBoundingClientRect().height)));
  expect(tinggi.length).toBeGreaterThan(5);
  for (const t of tinggi) expect(t).toBeGreaterThanOrEqual(44);
});

test("tombol memperlihatkan cincin fokus saat dijangkau keyboard", async ({ page }) => {
  await page.goto("/katalog");
  await page.getByRole("button", { name: "Simpan" }).first().focus();

  const outline = await page.evaluate(() => {
    const gaya = getComputedStyle(document.activeElement!);
    return { lebar: gaya.outlineWidth, jenis: gaya.outlineStyle };
  });
  expect(outline).toEqual({ lebar: "2px", jenis: "solid" });
});

test("ukuran baca 150% di HP tanpa geser horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/katalog");
  await page.getByLabel("Ukuran baca").selectOption("150");

  const lebar = await page.evaluate(() => ({
    gulir: document.documentElement.scrollWidth,
    layar: document.documentElement.clientWidth,
  }));
  expect(lebar.gulir).toBeLessThanOrEqual(lebar.layar);
});

test("sampul yang gambarnya gagal dimuat diganti panel berwarna", async ({ page }) => {
  await page.goto("/katalog");
  // Kartu = induk dari blok teks yang berisi judul.
  const kartu = page.getByRole("heading", { name: "Warta Sabat" }).locator("xpath=../..");

  await expect(kartu.locator("img")).toHaveCount(0);
  await expect(kartu.locator('[aria-hidden="true"]', { hasText: "Warta Sabat" })).toBeVisible();
});

test("select bisa dipakai dengan keyboard dan pilihannya setinggi 44px", async ({ page }) => {
  await page.goto("/katalog");
  const pemicu = page.getByRole("combobox", { name: "Acara yang ingin dihadiri" });
  // Jauhkan tetikus agar sorotan pilihan hanya dari keyboard.
  await page.mouse.move(0, 0);
  await pemicu.focus();
  await page.keyboard.press("Enter");

  const pilihan = page.getByRole("option");
  await expect(pilihan).toHaveCount(3);
  await expect(pilihan.first()).toBeFocused();
  const tinggi = await pilihan.evaluateAll((el) =>
    el.map((e) => Math.round(e.getBoundingClientRect().height)),
  );
  for (const t of tinggi) expect(t).toBeGreaterThanOrEqual(44);

  // End melompat ke pilihan aktif terakhir; "Pendalaman Alkitab" nonaktif dilewati.
  // Radix bisa memfokuskan ulang pilihan pertama setelah posisi daftar dihitung (lebih
  // lambat di CI), jadi ulangi End sampai fokus benar-benar pindah.
  const khotbah = page.getByRole("option", { name: "Ibadah khotbah" });
  await expect(async () => {
    await page.keyboard.press("End");
    await expect(khotbah).toBeFocused({ timeout: 500 });
  }).toPass();
  await page.keyboard.press("Enter");
  await expect(pemicu).toHaveText(/Ibadah khotbah/);
  await expect(pemicu).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  const hasil = await new AxeBuilder({ page }).include("[role=listbox]").analyze();
  expect(hasil.violations).toEqual([]);
});

test("label checkbox ikut menjadi target sentuh setinggi 44px", async ({ page }) => {
  await page.goto("/katalog");
  const kotak = page.getByRole("checkbox", { name: "Ingatkan saya sehari sebelumnya" });
  await expect(kotak).toBeChecked();

  await page.getByText("Ingatkan saya sehari sebelumnya").click();
  await expect(kotak).not.toBeChecked();

  const baris = await kotak.evaluate((el) => el.parentElement!.getBoundingClientRect().height);
  expect(baris).toBeGreaterThanOrEqual(44);
});

test("menu dibuka dengan keyboard, butirnya setinggi 44px, dan Esc mengembalikan fokus", async ({
  page,
}) => {
  await page.goto("/katalog");
  await page.mouse.move(0, 0);
  const pemicu = page.locator("button[aria-haspopup=menu]", { hasText: "Bagikan" });
  const menu = page.getByRole("menu");
  // Ulangi sampai halaman terhidrasi dan Enter benar-benar membuka menu.
  await expect(async () => {
    await pemicu.focus();
    await page.keyboard.press("Enter");
    await expect(menu).toBeVisible({ timeout: 500 });
  }).toPass();

  await expect(page.getByRole("menuitem", { name: "Salin tautan" })).toBeFocused();
  const tinggi = await page
    .getByRole("menuitem")
    .evaluateAll((el) => el.map((e) => Math.round(e.getBoundingClientRect().height)));
  expect(tinggi).toHaveLength(3);
  for (const t of tinggi) expect(t).toBeGreaterThanOrEqual(44);
  const hasil = await new AxeBuilder({ page }).include("[role=menu]").analyze();
  expect(hasil.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(pemicu).toBeFocused();
});

test("dialog mengunci fokus, lolos axe di tema gelap, dan Esc menutupnya", async ({ page }) => {
  await page.goto("/katalog");
  await page.evaluate(() => {
    document.documentElement.setAttribute("data-gerak", "kurang");
    document.documentElement.setAttribute("data-tema", "gelap");
  });
  const pemicu = page.getByRole("button", { name: "Opsi baca" });
  const dialog = page.getByRole("dialog", { name: "Opsi baca" });
  await expect(async () => {
    await pemicu.click();
    await expect(dialog).toBeVisible({ timeout: 500 });
  }).toPass();

  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  }
  const hasil = await new AxeBuilder({ page })
    .include("[role=dialog]")
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze();
  expect(hasil.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(pemicu).toBeFocused();
});

test("sheet menempel di bawah layar HP dan tidak melebar", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/katalog");
  await page.evaluate(() => document.documentElement.setAttribute("data-gerak", "kurang"));
  const sheet = page.getByRole("dialog", { name: "Pilih minggu" });
  await expect(async () => {
    await page.getByRole("button", { name: "Pilih minggu" }).click();
    await expect(sheet).toBeVisible({ timeout: 500 });
  }).toPass();

  const kotak = await sheet.boundingBox();
  expect(kotak).not.toBeNull();
  expect(Math.round(kotak!.y + kotak!.height)).toBe(800);
  expect(Math.round(kotak!.x)).toBe(0);
  expect(Math.round(kotak!.width)).toBe(360);
});

test("toast muncul di dalam layar HP dan bisa ditutup", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/katalog");
  await page.evaluate(() => document.documentElement.setAttribute("data-gerak", "kurang"));
  const toast = page.getByRole("region", { name: /Notifikasi/ }).locator("li");
  await expect(async () => {
    await page.getByRole("button", { name: "Galat" }).click();
    await expect(toast.first()).toBeVisible({ timeout: 500 });
  }).toPass();

  await expect(toast.first()).toContainText("Gagal mengirim");
  const kotak = await toast.first().boundingBox();
  expect(kotak!.x).toBeGreaterThanOrEqual(0);
  expect(kotak!.x + kotak!.width).toBeLessThanOrEqual(360);
  expect(kotak!.y + kotak!.height).toBeLessThanOrEqual(800);

  await toast.first().getByRole("button", { name: "Tutup" }).click();
  await expect(toast).toHaveCount(0);
});
