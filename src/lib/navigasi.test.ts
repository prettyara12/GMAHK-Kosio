import { describe, expect, it } from "vitest";

import { NAV_UTAMA, hrefAktif, punyaAnak, semuaHref } from "./navigasi";

describe("hrefAktif", () => {
  const daftar = ["/", "/ibadah", "/ibadah/matahari-terbenam", "/warta", "/tentang"];

  it.each([
    ["/", "/"],
    ["/ibadah", "/ibadah"],
    ["/ibadah/", "/ibadah"],
    ["/ibadah/matahari-terbenam", "/ibadah/matahari-terbenam"],
    ["/warta/2026-12-19", "/warta"],
    ["/tentang/kepercayaan", "/tentang"],
  ])("%s → %s", (pathname, harapan) => {
    expect(hrefAktif(daftar, pathname)).toBe(harapan);
  });

  it.each(["/wartawan", "/kegiatan", "/ibadahku"])("%s tidak cocok dengan tautan mana pun", (p) => {
    expect(hrefAktif(daftar, p)).toBeUndefined();
  });

  it("beranda tidak ikut aktif di halaman lain", () => {
    expect(hrefAktif(["/"], "/ibadah")).toBeUndefined();
  });
});

describe("struktur navigasi", () => {
  it("semua href diawali / dan tidak ada yang ganda di navigasi utama", () => {
    const href = semuaHref(NAV_UTAMA);
    for (const h of href) expect(h).toMatch(/^\/[a-z0-9/-]*$/);
    expect(new Set(href).size).toBe(href.length);
  });

  it("grup punya anak, tautan langsung tidak", () => {
    expect(NAV_UTAMA.filter(punyaAnak).map((b) => b.label)).toEqual(["Ibadah", "Tentang"]);
  });
});
