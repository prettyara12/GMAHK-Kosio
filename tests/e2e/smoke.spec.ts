import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Smoke beranda", () => {
  test("tampil dengan bahasa Indonesia dan satu judul utama", async ({ page }) => {
    const respons = await page.goto("/");

    expect(respons?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });

  test("tidak bisa digeser menyamping", async ({ page }) => {
    await page.goto("/");

    const lebar = await page.evaluate(() => ({
      gulir: document.documentElement.scrollWidth,
      layar: document.documentElement.clientWidth,
    }));
    expect(lebar.gulir).toBeLessThanOrEqual(lebar.layar);
  });

  test("tanpa pelanggaran axe serious/critical", async ({ page }) => {
    await page.goto("/");

    const hasil = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    const berat = hasil.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(berat, JSON.stringify(berat, null, 2)).toEqual([]);
  });
});
